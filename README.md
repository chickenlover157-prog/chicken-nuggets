# standalone assistant

A chat app with its own backend, so it works as a real website — not just inside Claude.
`index.html` is the UI. `api/chat.js` is a small server that holds your Anthropic API key
and talks to Anthropic on the app's behalf, so the key never sits in the browser.

## 1. Get an Anthropic API key

Sign up / log in at https://console.anthropic.com, go to **API Keys**, and create one.
This is separate from any Claude.ai subscription — usage on this key is billed per token
through the Anthropic API, not through Claude.ai. Check current pricing on that same site
before deploying if cost matters to you.

## 2. Deploy to Vercel (free tier is fine for personal use)

**Easiest path — no command line:**
1. Push this folder to a new GitHub repo (or use Vercel's "upload folder" option at
   https://vercel.com/new).
2. In Vercel, import the repo/folder as a new project.
3. Before the first deploy (or right after, in Project Settings → Environment Variables), add:
   - `ANTHROPIC_API_KEY` — the key from step 1
   - `ACCESS_PASSWORD` — any password you choose, so strangers can't use your key
     (optional, but recommended since this URL will be public)
4. Deploy. Vercel gives you a URL like `https://your-app.vercel.app`.

**Command line path, if you prefer:**
```
npm install -g vercel
cd standalone-assistant
vercel
vercel env add ANTHROPIC_API_KEY
vercel env add ACCESS_PASSWORD
vercel --prod
```

## 3. Use it on iPhone

1. Open your `https://your-app.vercel.app` URL in Safari.
2. Tap the 🔑 icon in the header once and enter the `ACCESS_PASSWORD` you set (skip this
   if you didn't set one).
3. Optional but recommended: tap the Share icon → **Add to Home Screen**. It'll behave like
   a regular app icon and open full-screen, no Safari chrome.

## Notes

- The access key is a real server-side check (in `api/chat.js`) — unlike a client-side
  check, it can't be bypassed by viewing page source.
- There's no built-in rate limiting. If you're worried about cost, keep `ACCESS_PASSWORD`
  set and don't share the URL, or add your own rate limiting later.
- Test mode in the app is a debug view (latency, tokens, raw response) — it does not
  change model behavior.
