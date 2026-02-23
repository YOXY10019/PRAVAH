# Frontend - Next.js

## Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open http://localhost:3000

## Build for Production

```bash
npm run build
npm start
```

## Deployment on Vercel

1. Import project from GitHub
2. Set root directory: `frontend`
3. Framework preset: Next.js
4. Add environment variable:
   ```
   NEXT_PUBLIC_API_URL=https://your-backend.onrender.com
   ```
5. Deploy

## Environment Variables

Create `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Project Structure

```
frontend/
├── app/
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   └── globals.css     # Global styles
├── components/
│   ├── PredictionForm.tsx    # Input form
│   └── PredictionResult.tsx  # Results display
└── public/             # Static assets
```

## Styling

- Tailwind CSS for utility-first styling
- Custom color palette in `tailwind.config.ts`
- Responsive design for mobile/tablet/desktop
- Accessible components with ARIA labels

## Features

- Real-time form validation
- Loading states
- Error handling
- Responsive design
- Modern UI with animations
- Price formatting (Lakhs/Crores)
