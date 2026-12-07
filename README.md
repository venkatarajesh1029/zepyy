# Zepyy — Grocery Storefront

A responsive grocery-shopping website inspired by quick-commerce apps, with original Zepyy branding.

## Features
- Grocery categories: fruits, vegetables, dairy, staples, snacks, beverages and home care
- Product search and price sorting
- Add to cart, quantity controls and cart totals
- Delivery area field and demo checkout
- Mobile responsive layout
- Cart saved in browser local storage

## Run locally
No installation is required. Open `index.html` in a browser, or run a local server:

```bash
cd zepyy-grocery
python3 -m http.server 8000
```

Then open http://localhost:8000

## Free deployment options

### 1. Netlify (easiest)
1. Create a free account at https://www.netlify.com/
2. Open https://app.netlify.com/drop
3. Drag the `zepyy-grocery` folder (or its ZIP contents) onto the page.
4. Netlify publishes it and gives you a public `*.netlify.app` URL.

### 2. GitHub Pages
1. Create a GitHub account and a new public repository named `zepyy`.
2. Upload `index.html`, `style.css`, `app.js` and `README.md` to the repository root.
3. Open repository **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Wait for publishing. Your site URL will look like `https://YOUR-USERNAME.github.io/zepyy/`.

### 3. Cloudflare Pages
1. Create a free account at https://pages.cloudflare.com/
2. Choose **Create a project → Upload assets**.
3. Upload the project files (or folder) and deploy.
4. Cloudflare provides a public `*.pages.dev` URL.

## Important
This is a front-end demo. It does not process real payments, authenticate users, store orders in a shared database, or provide actual delivery. Cart data is stored only in the visitor's browser. To launch a real store, add a backend/database, authentication, inventory/order management and a payment gateway.
