# Deploy fix (Vercel)
The ZIP is FLAT: index.html, css/, js/ and vercel.json sit at the top level (no extra rawan-cv/ folder).
1. Unzip. Open the folder that contains index.html.
2. Upload the CONTENTS of that folder to the GitHub repo root (index.html must be at the repo root, with css/ and js/ next to it).
3. Vercel > Project > Settings > General > Root Directory: leave EMPTY (or "./"). Framework Preset: Other. Build Command / Output Directory: empty.
4. Deployments > Redeploy the latest commit (untick "Use existing Build Cache").
5. Hard refresh the live site (Ctrl+Shift+R).
Check: https://YOUR-SITE.vercel.app/css/style.css must show CSS text, not a 404 page.
