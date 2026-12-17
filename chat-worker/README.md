# Ask my résumé: chat worker

The site is static (GitHub Pages), so an API key can't live in it. This Cloudflare Worker holds the
OpenRouter key, accepts requests only from `tiburon-0.github.io` (and localhost:8000 for testing), and
answers only from `assets/profile.js`, which it downloads from the live site.

## Deploy (free Cloudflare account, about 5 minutes)

1. In OpenRouter, create a **new key just for this site** and give it a **credit limit** (for example $2).
   The limit is your protection if someone spams the bot.
2. From this folder, in PowerShell:

   ```powershell
   npx wrangler login
   npx wrangler secret put OPENROUTER_API_KEY   # paste the new key when asked
   npx wrangler deploy
   ```

3. Copy the URL it prints (like `https://ask-terry.<your-subdomain>.workers.dev`) into
   `chatUrl` at the top of `assets/profile.js`, then commit and push the site. The "Ask my résumé"
   section appears on its own once `chatUrl` is set.

## Changing what the bot knows

Edit `assets/profile.js` and push. The worker caches it for up to an hour.
