Quick steps to ensure the frontend points to your live backend

1. The frontend reads the base API URL from `import.meta.env.VITE_API_BASE_URL`.
2. I added a production env file: `.env.production` with:

```
VITE_API_BASE_URL=https://testandtrial07.onrender.com
```

3. On Render (Static Site `testAndtrial-1`), set the environment variable `VITE_API_BASE_URL` to the same value and redeploy the site.

Commands to test locally (build with production env):

```bash
# install deps
npm install
# build using production env file
npm run build
# serve the dist (example using serve package)
npm install -g serve
serve -s dist -l 5000
# open http://localhost:5000
```

If you want, I can commit and push these changes for you or trigger a manual redeploy on Render once you confirm.