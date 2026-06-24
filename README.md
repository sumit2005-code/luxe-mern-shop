# LUXE — MERN Ecommerce (Vercel Serverless)

Full-featured ecommerce store. Backend runs as a Vercel serverless function,
frontend is a React static build — both deployed on Vercel for free, no card required.

## Project Structure

```
ecommerce/
├── backend/             ← Express API (Vercel serverless)
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js        ← Entry point — exports Express app
│   ├── vercel.json      ← Vercel config for backend project
│   ├── seed.js          ← Seed sample products & admin user
│   └── .env.example     ← Copy to .env and fill in values
│
└── frontend/            ← React app (Vercel static build)
    ├── src/
    ├── vercel.json      ← Vercel config for frontend project
    ├── .env             ← Local dev API URL
    └── .env.production  ← Production API URL (set in Vercel dashboard)
```

---

## Local Development

### 1. Install dependencies
```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure backend environment
```bash
cd backend
cp .env.example .env
# Edit .env and fill in MONGO_URI, JWT_SECRET etc.
```

### 3. Seed the database (optional but recommended)
```bash
cd backend
node seed.js
# Creates 8 sample products + admin@luxe.com / admin123
```

### 4. Run locally
```bash
# Terminal 1 — backend
cd backend && npm run dev    # http://localhost:5000

# Terminal 2 — frontend
cd frontend && npm start     # http://localhost:3000
```

---

## Deploy to Vercel (Free — No Card)

### Step 1 — Push to GitHub
```bash
cd ecommerce
git init
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin https://github.com/YOURUSERNAME/luxe-ecommerce.git
git push -u origin main
```

### Step 2 — Deploy Backend

1. Go to vercel.com → Log in with GitHub
2. Click **Add New Project** → Import `luxe-ecommerce`
3. Set **Root Directory** → `backend`
4. Framework Preset → **Other**
5. Build Command → leave **empty**
6. Output Directory → leave **empty**
7. Add these **Environment Variables**:

| Key | Value | Where to get |
|-----|-------|--------------|
| `MONGO_URI` | `mongodb+srv://...` | MongoDB Atlas → Connect → Drivers |
| `JWT_SECRET` | random 64-char string | `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `NODE_ENV` | `production` | — |
| `STRIPE_SECRET_KEY` | `sk_test_...` | dashboard.stripe.com/test/apikeys |
| `STRIPE_PUBLISHABLE_KEY` | `pk_test_...` | same page |
| `GROQ_API_KEY` | `gsk_...` | console.groq.com/keys (optional) |
| `FRONTEND_URL` | `https://luxe-frontend.vercel.app` | set AFTER frontend is deployed |

8. Click **Deploy**
9. Your backend URL: `https://luxe-backend.vercel.app`
10. Test it: open `https://luxe-backend.vercel.app/api/health` → should show `{"status":"Server is running"}`

### Step 3 — Seed the Live Database

On your local machine, set `MONGO_URI` in `backend/.env` to your Atlas URI, then:
```bash
cd backend
node seed.js
# ✅ Seeded 8 products + admin account into Atlas
```

### Step 4 — Deploy Frontend

1. In Vercel → **Add New Project** → same `luxe-ecommerce` repo
2. Set **Root Directory** → `frontend`
3. Framework Preset → **Create React App**
4. Add **Environment Variables**:

| Key | Value |
|-----|-------|
| `REACT_APP_API_URL` | `https://luxe-backend.vercel.app/api` |
| `REACT_APP_STRIPE_PUBLISHABLE_KEY` | `pk_test_...` |

5. Click **Deploy**
6. Your frontend URL: `https://luxe-frontend.vercel.app`

### Step 5 — Connect Frontend URL to Backend CORS

1. Go to your **backend** Vercel project → Settings → Environment Variables
2. Update `FRONTEND_URL` to your actual frontend URL e.g. `https://luxe-frontend.vercel.app`
3. Go to **Deployments** → click **Redeploy** (so CORS picks up the new value)

### Step 6 — Test Everything

- [ ] `https://luxe-frontend.vercel.app` loads
- [ ] Products appear (from Atlas via backend)
- [ ] Register / Login works
- [ ] Add to cart → Checkout → Card payment with `4242 4242 4242 4242`
- [ ] Order appears in My Orders
- [ ] AI chatbot responds
- [ ] Footer links work
- [ ] `/admin` → login with `admin@luxe.com` / `admin123`

---

## Environment Variables Reference

### Backend (set in Vercel dashboard)
| Variable | Required | Description |
|----------|----------|-------------|
| `MONGO_URI` | ✅ | MongoDB Atlas connection string |
| `JWT_SECRET` | ✅ | Random secret for signing JWT tokens |
| `NODE_ENV` | ✅ | Set to `production` |
| `FRONTEND_URL` | ✅ | Your Vercel frontend URL (for CORS) |
| `STRIPE_SECRET_KEY` | ⚪ | Stripe test secret key |
| `STRIPE_PUBLISHABLE_KEY` | ⚪ | Stripe test publishable key |
| `GROQ_API_KEY` | ⚪ | Groq API key for AI chat |

### Frontend (set in Vercel dashboard)
| Variable | Required | Description |
|----------|----------|-------------|
| `REACT_APP_API_URL` | ✅ | Your backend Vercel URL + /api |
| `REACT_APP_STRIPE_PUBLISHABLE_KEY` | ⚪ | Stripe publishable key |

---

## Costs — ₹0 Forever

| Service | Plan | Cost | Card? |
|---------|------|------|-------|
| MongoDB Atlas | M0 Free | Free | ❌ |
| Vercel (backend) | Hobby | Free | ❌ |
| Vercel (frontend) | Hobby | Free | ❌ |
| Stripe | Test mode | Free | ❌ |
| Groq | Free tier | Free | ❌ |

## Default Credentials (after seed)
- **Admin:** admin@luxe.com / admin123
- **Stripe test card:** 4242 4242 4242 4242, any future date, any CVC
