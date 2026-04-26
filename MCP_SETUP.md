# Local Skills + MCP setup (LANDING)

## What is already installed in this folder

- `UI UX Pro Max` skill for Codex: `.codex/skills/ui-ux-pro-max/`
- `Motion` package: `motion` in `devDependencies`
- `21st Magic MCP` package: `@21st-dev/magic` in `devDependencies`
- Local MCP config: `.mcp.json`

## One-time API key setup

1. Get your key: `https://21st.dev/magic/console`
2. Copy env template:

```powershell
cd C:\Users\ASUS\TradingOS\LANDING
Copy-Item .env.example .env
```

3. Put your real key into `.env`:

```text
TWENTY_FIRST_API_KEY=...
```

## Quick checks

```powershell
cd C:\Users\ASUS\TradingOS\LANDING
npm run motion:check
npm run mcp:magic:smoke
```

## Run Magic MCP with your local .env key

```powershell
cd C:\Users\ASUS\TradingOS\LANDING
npm run mcp:magic:run
```

## Reinstall skill into this folder (if needed)

```powershell
cd C:\Users\ASUS\TradingOS\LANDING
npm run skill:uipro:install
```
