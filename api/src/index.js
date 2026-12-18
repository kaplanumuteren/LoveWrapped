const MAX_BYTES = 2 * 1024 * 1024;
const TYPES = {
  'image/webp': 'webp',
  'image/jpeg': 'jpg',
  'image/png': 'png'
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'access-control-allow-origin': '*',
      'access-control-allow-methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'access-control-allow-headers': 'content-type, x-admin-pass, x-slug, x-target',
      'cache-control': 'no-store'
    }
  });
}

function cors(response) {
  const headers = new Headers(response.headers);
  headers.set('access-control-allow-origin', '*');
  headers.set('access-control-allow-methods', 'GET, POST, PUT, DELETE, OPTIONS');
  headers.set('access-control-allow-headers', 'content-type, x-admin-pass, x-slug, x-target');
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

function validSlug(value) {
  return typeof value === 'string' && /^[a-z0-9][a-z0-9-_]{0,39}$/.test(value);
}

function validKey(value) {
  return typeof value === 'string' && /^[A-Za-z0-9/_\-.]+$/.test(value) && !value.includes('..');
}

function randomId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID().slice(0, 8);
  return Math.random().toString(36).slice(2, 10);
}

function isAdmin(request, env) {
  const pass = request.headers.get('x-admin-pass') || '';
  return Boolean(env.LOVEWRAPPED_ADMIN_PASS) && pass === env.LOVEWRAPPED_ADMIN_PASS;
}

async function hashPin(pin) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(pin || '')));
  return Array.from(new Uint8Array(bytes)).map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

function recordKey(slug) {
  return `records/${slug}.json`;
}

function analysisKey(slug) {
  return `analysis/${slug}.json`;
}

function cleanSummary(input) {
  const value = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
  const text = (v, max) => String(v ?? '').slice(0, max);
  const count = (v) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(0, Math.min(1e12, Math.floor(n))) : 0;
  };
  const list = (v, max) => Array.isArray(v) ? v.slice(0, max).map((item) => text(item, 80)) : [];
  return {
    isimler: list(value.isimler, 4),
    toplam: count(value.toplam),
    adet: Array.isArray(value.adet) ? value.adet.slice(0, 4).map(count) : [],
    kelime: text(value.kelime, 60),
    emoji: text(value.emoji, 20),
    saat: count(value.saat) % 24,
    seniSeviyorum: count(value.seniSeviyorum)
  };
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return cors(new Response(null, { status: 204 }));
    const url = new URL(request.url);
    const recordMatch = url.pathname.match(/^\/api\/records\/([a-z0-9][a-z0-9-_]{0,39})$/);
    const publicMatch = url.pathname.match(/^\/api\/record\/([a-z0-9][a-z0-9-_]{0,39})$/);
    const analysisMatch = url.pathname.match(/^\/api\/analysis\/([a-z0-9][a-z0-9-_]{0,39})$/);

    if (url.pathname.startsWith('/assets/')) {
      if (request.method !== 'GET' && request.method !== 'HEAD') return cors(json({ error: 'Method not allowed' }, 405));
      let key;
      try {
        key = decodeURIComponent(url.pathname.slice('/assets/'.length));
      } catch (error) {
        return cors(json({ error: 'Invalid key' }, 400));
      }
      if (!validKey(key)) return cors(json({ error: 'Invalid key' }, 400));
      const object = await env.LOVEWRAPPED_ASSETS.get(key);
      if (!object) return cors(json({ error: 'Not found' }, 404));
      const headers = new Headers();
      headers.set('content-type', object.httpMetadata?.contentType || 'application/octet-stream');
      headers.set('cache-control', 'public, max-age=31536000, immutable');
      headers.set('access-control-allow-origin', '*');
      headers.set('etag', object.etag);
      return new Response(request.method === 'HEAD' ? null : object.body, { headers });
    }

    if (url.pathname === '/api/records') {
      if (request.method !== 'GET') return cors(json({ error: 'Method not allowed' }, 405));
      if (!isAdmin(request, env)) return cors(json({ error: 'Unauthorized' }, 401));
      const listed = await env.LOVEWRAPPED_ASSETS.list({ prefix: 'records/', limit: 1000 });
      const items = [];
      for (const item of listed.objects) {
        const object = await env.LOVEWRAPPED_ASSETS.get(item.key);
        if (!object) continue;
        try {
          const data = await object.json();
          const analysis = await env.LOVEWRAPPED_ASSETS.get(analysisKey(data.slug));
          if (analysis) {
            try {
              data.analysis = await analysis.json();
            } catch (error) {}
          }
          items.push(data);
        } catch (error) {}
      }
      items.sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
      return cors(json({ items }));
    }

    if (analysisMatch) {
      const slug = analysisMatch[1];
      if (request.method === 'POST') {
        const token = request.headers.get('x-analysis-token') || '';
        const recordObject = await env.LOVEWRAPPED_ASSETS.get(recordKey(slug));
        if (!recordObject) return cors(json({ error: 'Not found' }, 404));
        const record = await recordObject.json().catch(() => ({}));
        if (!record.analysisToken || !token || token !== record.analysisToken) return cors(json({ error: 'Geçersiz bağlantı' }, 401));
        const body = await request.text();
        if (body.length > 64000) return cors(json({ error: 'Özet çok büyük' }, 413));
        let payload;
        try {
          payload = JSON.parse(body);
        } catch (error) {
          return cors(json({ error: 'Geçersiz özet' }, 400));
        }
        const stored = {
          slug,
          summary: cleanSummary(payload.summary || payload),
          submittedAt: new Date().toISOString()
        };
        await env.LOVEWRAPPED_ASSETS.put(analysisKey(slug), JSON.stringify(stored), {
          httpMetadata: {
            contentType: 'application/json; charset=utf-8',
            cacheControl: 'no-store'
          },
          customMetadata: { slug, submittedAt: stored.submittedAt }
        });
        return cors(json({ ok: true, submittedAt: stored.submittedAt }), 201);
      }
      if (request.method === 'GET') {
        if (!isAdmin(request, env)) return cors(json({ error: 'Unauthorized' }, 401));
        const object = await env.LOVEWRAPPED_ASSETS.get(analysisKey(slug));
        if (!object) return cors(json({ error: 'Not found' }, 404));
        return cors(json(await object.json()));
      }
      return cors(json({ error: 'Method not allowed' }, 405));
    }

    if (publicMatch) {
      if (request.method !== 'GET') return cors(json({ error: 'Method not allowed' }, 405));
      const slug = publicMatch[1];
      const object = await env.LOVEWRAPPED_ASSETS.get(recordKey(slug));
      if (!object) return cors(json({ error: 'Not found' }, 404));
      const data = await object.json();
      const { pin, ...safe } = data;
      safe.slug = slug;
      safe.pinHash = data.pinHash || await hashPin(pin);
      return cors(json(safe));
    }

    if (recordMatch) {
      if (request.method !== 'GET' && request.method !== 'PUT' && request.method !== 'DELETE') return cors(json({ error: 'Method not allowed' }, 405));
      if (!isAdmin(request, env)) return cors(json({ error: 'Unauthorized' }, 401));
      const slug = recordMatch[1];
      if (request.method === 'GET') {
        const object = await env.LOVEWRAPPED_ASSETS.get(recordKey(slug));
        if (!object) return cors(json({ error: 'Not found' }, 404));
        return cors(json(await object.json()));
      }
      if (request.method === 'DELETE') {
        await env.LOVEWRAPPED_ASSETS.delete(recordKey(slug));
        await env.LOVEWRAPPED_ASSETS.delete(analysisKey(slug));
        return cors(json({ ok: true, slug }));
      }
      let data;
      try {
        data = await request.json();
      } catch (error) {
        return cors(json({ error: 'Geçersiz JSON' }, 400));
      }
      if (!data || typeof data !== 'object' || Array.isArray(data)) return cors(json({ error: 'Geçersiz kayıt' }, 400));
      data.slug = slug;
      data.pinHash = await hashPin(data.pin);
      data.updatedAt = new Date().toISOString();
      await env.LOVEWRAPPED_ASSETS.put(recordKey(slug), JSON.stringify(data), {
        httpMetadata: {
          contentType: 'application/json; charset=utf-8',
          cacheControl: 'no-cache'
        },
        customMetadata: { slug, updatedAt: data.updatedAt }
      });
      return cors(json({ ok: true, slug, pinHash: data.pinHash }), 201);
    }

    if (url.pathname === '/upload') {
      if (request.method !== 'POST') return cors(json({ error: 'Method not allowed' }, 405));
      if (!isAdmin(request, env)) return cors(json({ error: 'Unauthorized' }, 401));
      const slug = (request.headers.get('x-slug') || '').trim().toLowerCase();
      if (!validSlug(slug)) return cors(json({ error: 'Invalid slug' }, 400));
      const contentType = (request.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
      const ext = TYPES[contentType];
      if (!ext) return cors(json({ error: 'Use WebP, JPEG or PNG' }, 400));
      const bytes = await request.arrayBuffer();
      if (bytes.byteLength > MAX_BYTES) return cors(json({ error: 'Dosya çok büyük' }, 413));
      if (bytes.byteLength === 0) return cors(json({ error: 'Boş dosya' }, 400));
      const key = `customers/${slug}/${Date.now()}-${randomId()}.${ext}`;
      await env.LOVEWRAPPED_ASSETS.put(key, bytes, {
        httpMetadata: {
          contentType,
          cacheControl: 'public, max-age=31536000, immutable'
        },
        customMetadata: {
          slug,
          uploadedAt: new Date().toISOString()
        }
      });
      return cors(json({
        key,
        url: new URL(`/assets/${key}`, request.url).toString(),
        size: bytes.byteLength
      }), 201);
    }

    return cors(json({ error: 'Not found' }, 404));
  }
};
