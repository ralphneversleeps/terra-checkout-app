# Terra Checkout Assurance

A Shopify Checkout UI Extension for **itsterra.com.au** that displays trust and assurance badges on the checkout page to build customer confidence at the point of purchase.

## What it does

Renders a clean row of trust badges directly inside the Shopify checkout:

| Badge | Message |
|-------|---------|
| 🔒 | Secure checkout |
| 🚚 | Free shipping over $35 |
| ↩️ | 30-day returns |
| 🇦🇺 | Australian owned |

The badges appear as a horizontal strip with a thin divider above them, styled to blend naturally with the Shopify checkout UI.

## File structure

```
terra-checkout-app/
├── shopify.app.toml              # Shopify app config (client ID, URLs, scopes)
├── package.json                  # Root package (Shopify CLI)
├── .env                          # API credentials (do not commit to git)
├── README.md                     # This file
├── DEPLOY.md                     # Step-by-step deployment guide
└── extensions/
    └── checkout-assurance/
        ├── shopify.extension.toml  # Extension config (type, target)
        ├── package.json            # Extension dependencies
        ├── tsconfig.json           # TypeScript config
        └── src/
            └── Checkout.tsx        # The UI extension component
```

## Tech stack

- **Shopify CLI** — build & deploy tooling
- **@shopify/ui-extensions-react** — Shopify's checkout React component library
- **React 18** — component rendering
- **TypeScript** — type safety

## Deployment

See [DEPLOY.md](./DEPLOY.md) for full step-by-step instructions.
