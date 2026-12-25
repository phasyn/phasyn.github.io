// Only the finished cut and its cover belong to this route. The storage origin stays private.
const prefix = '/media/night-signal/';
const files = new Map([
  ['films/night-signal.mp4', 'video/mp4'],
  ['images/home/film-poster.webp', 'image/webp'],
]);

// MiniMax H3 Community License, sections I.5 and V.4. Fail closed for missing or
// unrecognised codes. Include the overseas territories of excluded countries.
const territories = new Set(
  'AD AE AF AG AL AM AO AR AU AZ BA BB BD BF BH BI BJ BN BO BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CX DJ DM DO DZ EC EG EH ER ET FJ FM GA GD GE GH GM GN GQ GT GW GY HK HM HN HT ID IL IN IQ IR IS JM JO JP KE KG KH KI KM KN KP KW KZ LA LB LC LI LK LR LS LY MA MC MD ME MG MH MK ML MM MN MO MR MU MV MW MX MY MZ NA NE NF NG NI NO NP NR NU NZ OM PA PE PG PH PK PS PW PY QA RS RU RW SA SB SC SD SG SJ SL SM SN SO SR SS ST SV SY SZ TD TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UY UZ VA VC VE VN VU WS YE ZA ZM ZW'.split(
    ' ',
  ),
);

function response(status, body = null, headers = {}) {
  return new Response(body, {
    status,
    headers: {
      'Cache-Control': 'private, no-store, no-transform',
      'CDN-Cache-Control': 'no-store',
      'Cross-Origin-Resource-Policy': 'same-origin',
      'X-Content-Type-Options': 'nosniff',
      ...headers,
    },
  });
}

// A player requests one contiguous byte range, including suffix and open-ended requests.
function byteRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(header.trim());
  if (!match || (!match[1] && !match[2])) return null;
  const offset = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
  const last = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  return offset <= last ? { offset, length: last + 1 - offset } : null;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.origin !== 'https://phasyn.dev' || !url.pathname.startsWith(prefix)) return response(404);
    if (!['GET', 'HEAD'].includes(request.method)) return response(405, null, { Allow: 'GET, HEAD' });

    const key = url.pathname.slice(prefix.length);
    if (key !== 'availability' && !files.has(key)) return response(404);
    // Only use edge-provided location data. Never take a region from the client.
    const region = request.cf?.country;
    if (!region || region === 'XX' || region === 'T1') return response(503);
    if (request.cf?.isEUCountry === '1' || !territories.has(region)) return response(451);

    const head = request.method === 'HEAD';
    if (key === 'availability') {
      return response(200, head ? null : JSON.stringify({ available: true }), { 'Content-Type': 'application/json' });
    }

    const headers = { 'Content-Type': files.get(key), 'Accept-Ranges': 'bytes' };
    const range = request.headers.get('Range');
    let part;
    if (head || range) {
      const meta = await env.SCREENING.head(key);
      if (!meta) return response(404);
      headers.ETag = meta.httpEtag;
      headers['Content-Length'] = String(meta.size);
      if (head) return response(200, null, headers);
      const validator = request.headers.get('If-Range');
      if (!validator || validator === meta.httpEtag) {
        part = byteRange(range, meta.size);
        if (!part) return response(416, null, { 'Content-Range': 'bytes */' + meta.size });
      }
    }
    const object = await env.SCREENING.get(key, part ? { range: part } : {});
    if (!object) return response(404);
    headers.ETag = object.httpEtag;
    headers['Content-Length'] = String(part?.length ?? object.size);
    if (part) headers['Content-Range'] = `bytes ${part.offset}-${part.offset + part.length - 1}/${object.size}`;
    return response(part ? 206 : 200, object.body, headers);
  },
};
