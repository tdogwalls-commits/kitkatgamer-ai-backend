# Kit Kat Gamer AI Backend (GPT-5 Edition)

## 🚀 Quick Deploy (Render)

1. Push this folder to a GitHub repo.
2. Go to [https://render.com](https://render.com) → New Web Service.
3. Connect your repo.
4. Set build command: `npm install`
5. Set start command: `npm start`
6. Add environment variable:
   - `OPENAI_API_KEY` = your key
7. Deploy → get URL like `https://kitkatgamer-ai.onrender.com`
8. Update your frontend `app.js` fetch URL:
   ```js
   const res = await fetch(`https://kitkatgamer-ai.onrender.com/api/review?game=${encodeURIComponent(q)}`);
   ```

## 💻 Local Test
```bash
npm install
cp .env.example .env
npm start
```
Then visit: http://localhost:3000/api/review?game=Halo%20Infinite

## 🌐 Vercel Alternative
1. Import repo into [https://vercel.com](https://vercel.com).
2. Add `OPENAI_API_KEY` in Environment Variables.
3. Deploy → use `https://kitkatgamer-ai.vercel.app`.
