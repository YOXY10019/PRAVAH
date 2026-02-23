# Deployment Guide

## Prerequisites

- GitHub account
- Render account (for backend)
- Vercel account (for frontend)

## Step 1: Train the Model

Before deployment, train the ML model locally:

```bash
cd ml
pip install -r requirements.txt
python train_model.py
```

This creates `backend/model.pkl` and `backend/location_encoder.pkl`.

## Step 2: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

## Step 3: Deploy Backend to Render

1. Go to https://render.com
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Render auto-detects `backend/render.yaml`
5. Configuration:
   - Name: `navi-mumbai-price-api`
   - Environment: `Python 3`
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
   - Root Directory: `backend`
6. Add environment variables (optional):
   - `ENVIRONMENT=production`
   - `LOG_LEVEL=INFO`
7. Click "Create Web Service"
8. Wait for deployment (5-10 minutes)
9. Copy your backend URL: `https://your-app.onrender.com`

## Step 4: Deploy Frontend to Vercel

1. Go to https://vercel.com
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Configuration:
   - Framework Preset: `Next.js`
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `.next`
5. Add environment variable:
   - Key: `NEXT_PUBLIC_API_URL`
   - Value: `https://your-app.onrender.com` (from Step 3)
6. Click "Deploy"
7. Wait for deployment (2-5 minutes)
8. Your app is live at: `https://your-app.vercel.app`

## Step 5: Update CORS (Backend)

After frontend deployment, update backend CORS settings:

1. In `backend/main.py`, update `allow_origins`:
   ```python
   allow_origins=["https://your-app.vercel.app"]
   ```
2. Commit and push changes
3. Render will auto-deploy

## Verification

Test your deployed application:

1. Visit your Vercel URL
2. Fill in property details
3. Click "Predict Price"
4. Verify prediction appears

## Monitoring

### Backend (Render)
- View logs: Render Dashboard → Your Service → Logs
- Monitor health: `https://your-app.onrender.com/health`
- API docs: `https://your-app.onrender.com/docs`

### Frontend (Vercel)
- View logs: Vercel Dashboard → Your Project → Deployments
- Analytics: Vercel Dashboard → Analytics

## Troubleshooting

### Backend Issues

**Model not loading:**
- Ensure `model.pkl` and `location_encoder.pkl` are in `backend/` directory
- Check Render logs for errors
- Verify files are committed to Git

**CORS errors:**
- Update `allow_origins` in `backend/main.py`
- Redeploy backend

### Frontend Issues

**API connection failed:**
- Verify `NEXT_PUBLIC_API_URL` environment variable
- Check backend is running: visit `/health` endpoint
- Check browser console for errors

**Build failed:**
- Check Node.js version (should be 18+)
- Verify all dependencies in `package.json`
- Check Vercel build logs

## Custom Domain (Optional)

### Render
1. Go to Settings → Custom Domain
2. Add your domain
3. Update DNS records

### Vercel
1. Go to Settings → Domains
2. Add your domain
3. Update DNS records

## Continuous Deployment

Both platforms support automatic deployments:
- Push to `main` branch → Auto-deploy
- Pull requests → Preview deployments

## Cost

- **Render Free Tier**: 750 hours/month, sleeps after 15 min inactivity
- **Vercel Free Tier**: Unlimited deployments, 100GB bandwidth

For production, consider paid plans for better performance.
