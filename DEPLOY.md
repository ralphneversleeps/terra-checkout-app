# Deploying Terra Checkout Assurance

This guide walks through deploying the checkout trust badges extension to itsterra.com.au.

---

## Prerequisites

You'll need:

1. **Node.js 18 or later** — check with `node --version`
   - Download from: https://nodejs.org

2. **Shopify CLI** — install globally:
   ```bash
   npm install -g @shopify/cli
   ```
   Verify: `shopify version`

3. **Access to the Shopify Partner account** that owns the `terra-checkout-assurance` app
   (the account that created the app at partners.shopify.com)

4. **Your store's `.myshopify.com` URL** — this is different from your custom domain.
   To find it:
   - Log in to Shopify Admin at https://itsterra.com.au/admin
   - Go to **Settings → Domains**
   - Your `.myshopify.com` URL will be listed there (e.g. `itsterra.myshopify.com`)

---

## Step 1 — Install dependencies

Open a terminal and run:

```bash
# Navigate to the project root
cd ~/Documents/github/terra-checkout-app

# Install root dependencies (Shopify CLI)
npm install

# Install extension dependencies
cd extensions/checkout-assurance
npm install

# Go back to project root
cd ../..
```

---

## Step 2 — Log in to Shopify CLI

```bash
shopify auth login --store itsterra.myshopify.com
```

> ⚠️ Replace `itsterra.myshopify.com` with your actual `.myshopify.com` URL if different.

This will open a browser window asking you to log in to your **Shopify Partner account**
(the one that owns this app). Approve the connection.

---

## Step 3 — Deploy

From the project root (`terra-checkout-app/`):

```bash
shopify app deploy
```

The CLI will:
- Build the TypeScript extension
- Upload it to Shopify
- Ask you to confirm the deployment — type **yes** when prompted

A successful deploy looks like:
```
✓ Extension deployed
  - Checkout Assurance (checkout-assurance)
```

---

## Step 4 — Activate the extension in the Checkout Editor

After deploying, the extension won't appear on checkout automatically — you need to add it via the Checkout Editor.

1. Go to **Shopify Admin** → **Settings** (bottom-left cog icon)
2. Click **Checkout**
3. Under "Checkout customization", click **Customize**
4. The **Checkout Editor** opens (a visual drag-and-drop editor)
5. In the left sidebar, click **Add block** (or the `+` icon in the checkout sections)
6. Search for **"Checkout Assurance"** and click it
7. Drag it to your preferred position (recommended: below the order summary, or above the payment section)
8. Click **Save** in the top-right corner

The trust badges will now appear on all checkouts for itsterra.com.au. ✅

---

## Troubleshooting

### "App not found" error during deploy
Make sure you're logged in with the Partner account that owns the `terra-checkout-assurance` app (Client ID: `52e95eaaeec092e06fa5a5ccb533a72b`).

### Extension doesn't appear in Checkout Editor
- Wait 1–2 minutes after deploying — Shopify can take a moment to propagate
- Refresh the Checkout Editor page
- Make sure you're in the correct store

### TypeScript errors during build
Run from the extension directory:
```bash
cd extensions/checkout-assurance
npx tsc --noEmit
```

---

## Re-deploying after changes

If you update `Checkout.tsx` or any extension file, just run:

```bash
shopify app deploy
```

from the project root again. Changes go live immediately after saving in the Checkout Editor.
