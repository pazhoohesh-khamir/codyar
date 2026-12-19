import fs from "node:fs";
let pages = {};
for (let file of fs.readdirSync("dist").filter((f) => f.endsWith(".webp"))) {
  pages[parseInt(file)] =
    "data:image/webp;base64," +
    fs.readFileSync("dist/" + file).toString("base64");
  fs.unlinkSync("dist/" + file);
}
let html = fs
  .readFileSync("dist/index.html", "utf8")
  .replace('<meta charset="utf-8">', "")
  .replace(
    '<html dir="rtl" lang="fa">',
    '<html dir="rtl" lang="fa"><head><meta charset="utf-8">',
  )
  .replace(
    '<div id="root">',
    "<script>window.guidePages=" +
      JSON.stringify(pages) +
      '</script></head><body><div id="root">',
  )
  .replace("</html>", "</body></html>");
fs.writeFileSync("dist/index.html", html);
fs.writeFileSync(
  "../Codyar.html",
  html.replace(/<link rel="manifest"[^>]+>/, ""),
);
fs.writeFileSync(
  "dist/sw.js",
  `const v='codyar-${Date.now()}';self.oninstall=e=>e.waitUntil(caches.open(v).then(c=>c.addAll(['./','./index.html','./app.webmanifest','./192.png','./512.png'])).then(()=>self.skipWaiting()));self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('codyar-')&&k!==v).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));self.onfetch=e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).catch(()=>caches.match('./index.html'))))}`,
);
