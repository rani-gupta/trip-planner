/* Trip Planner service worker: pages and libraries network-first (so updates arrive), music clips cached after first play */
const V = "tp-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));

async function audio(r) {
  const c = await caches.open(V);
  let res = await c.match(r.url);
  if (!res) {
    const net = await fetch(r.url);
    if (!net.ok) return net;
    c.put(r.url, net.clone());
    res = net;
  }
  const range = r.headers.get("range");
  if (!range) return res;
  const buf = await res.arrayBuffer(), m = /bytes=(\d*)-(\d*)/.exec(range);
  const s = +m[1] || 0, e = m[2] ? Math.min(+m[2], buf.byteLength - 1) : buf.byteLength - 1;
  return new Response(buf.slice(s, e + 1), { status: 206, headers: {
    "Content-Type": "audio/mpeg", "Content-Range": "bytes " + s + "-" + e + "/" + buf.byteLength, "Content-Length": String(e - s + 1) } });
}
async function netFirst(r) {
  const c = await caches.open(V);
  try {
    // always ask the server whether the page changed, instead of trusting the browser's 10 minute copy
    const net = await (r.mode === "navigate" ? fetch(r.url, { cache: "no-cache", credentials: "same-origin" }) : fetch(r));
    if (net && (net.ok || net.type === "opaque")) c.put(r, net.clone());
    return net;
  } catch (err) {
    const hit = await c.match(r, { ignoreSearch: r.mode === "navigate" });
    if (hit) return hit;
    throw err;
  }
}
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin === location.origin && /\/audio\//.test(u.pathname)) { e.respondWith(audio(r)); return; }
  if (u.origin === location.origin || /(^|\.)(cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(u.hostname)) e.respondWith(netFirst(r));
});
