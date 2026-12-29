# Portfolio chat Worker

This Cloudflare Worker validates chat requests and calls Groq. The Groq API key stays in a Worker secret and is never included in the browser bundle.
 
## Deploy

1. Create a Groq API key from the Groq console.
2. Install Wrangler or run it with `npx wrangler` from this directory.
3. Update `ALLOWED_ORIGINS` in `wrangler.toml` with the exact origin(s) serving the portfolio. Keep `http://localhost:5173` for local development; separate origins with commas.
4. Add the key as a Worker secret, then deploy:

   ```powershell
   npx wrangler secret put GROQ_API_KEY
   npx wrangler deploy
   ```

5. Copy the deployed Worker URL into `my-website-2/.env.local`:

   ```env
   VITE_CHAT_API_URL=https://bahasuru-about-chat.<your-subdomain>.workers.dev/api/chat
   ```

6. Restart Vite for local development, or rebuild and redeploy the portfolio so its static assets include the Worker URL.

The browser sends requests to `/api/chat` on the configured Worker. The Worker only accepts POST requests at that path and limits each conversation to 12 messages of up to 1,000 characters each.
