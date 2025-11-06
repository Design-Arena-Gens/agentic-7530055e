# MemoryCoach AI 🧠

**Train Your Brain in 10 Minutes a Day**

An AI-powered SaaS application that helps users improve their memory, focus, and recall using neuroscience-based training, spaced repetition, and personalized AI coaching.

## 🚀 Quick Start

The application is built and ready to run locally or deploy to Vercel.

### Local Development

```bash
npm install
npm run dev
```

Visit http://localhost:3000

### Production Build

```bash
npm run build
npm start
```

## 📋 Features

### Core Modules
- ✅ Authentication (Email login/signup)
- ✅ User Onboarding (Age, goal, language selection)
- ✅ Memory Assessment (5-minute baseline test)
- ✅ Daily AI Training (Adaptive difficulty)
- ✅ Progress Dashboard (Stats, streaks, XP)
- ✅ Analytics & Insights (Charts, trends)
- ✅ Gamification (XP, badges, levels)
- ✅ Multi-language (English & Hindi)
- ✅ Premium Upgrade CTA

### Training Exercises
- Word Recall
- Pattern Recognition
- Sequence Memory
- Number Recall

## 🎯 User Journey

1. **Landing Page** → Sign up or Login
2. **Onboarding** → Set preferences
3. **Assessment** → Take memory test
4. **Dashboard** → View progress
5. **Training** → Daily workouts
6. **Progress** → Track improvement

## 🛠️ Tech Stack

- Next.js 16 + React + TypeScript
- Tailwind CSS
- Recharts (Analytics)
- Lucide React (Icons)
- Firebase (Ready for integration)
- LocalStorage (Current auth)

## 📁 Project Structure

```
app/
├── page.tsx              # Landing page
├── login/                # Login
├── signup/               # Sign up
├── onboarding/           # Onboarding flow
├── assessment/           # Memory test
├── dashboard/            # Main dashboard
├── training/             # Training session
└── progress/             # Progress analytics

components/
└── Navbar.tsx            # Navigation

contexts/
├── AuthContext.tsx       # Auth state
└── LanguageContext.tsx   # i18n

lib/
├── firebase.ts           # Firebase config
├── types.ts              # TypeScript types
└── exercises.ts          # Exercise logic
```

## 🔥 Key Features

### Adaptive AI Training
- Difficulty adjusts based on performance
- Personalized exercise generation
- Smart scoring algorithm

### Gamification
- XP system (50 XP per session)
- Daily streak tracking
- Badge collection
- Level progression

### Analytics
- Weekly improvement graphs
- Accuracy tracking
- Reaction time monitoring
- AI-generated insights

### Multi-language Support
- English (EN)
- Hindi (हि)
- Easy language toggle

## 🎨 Design

- **Theme**: Purple & Blue gradient
- **Font**: Poppins
- **Style**: Minimal, rounded cards, smooth transitions
- **UX**: Clean, accessible, senior-friendly

## 🚢 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Or connect your GitHub repo to Vercel dashboard.

### Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
```

## 📊 Success Metrics

- Day 1 Retention: >40%
- Avg Session Duration: 8+ min
- Conversion Rate: 2-5%
- User Rating: >4.2/5

## 🎯 Target Audience

- 📚 Students (exam preparation)
- 💼 Professionals (focus improvement)
- 👴 Seniors (memory wellness)

## 💰 Monetization

- **Free**: Basic features, limited exercises
- **Premium**: ₹199/month or ₹1999/year
  - All exercises unlocked
  - Advanced analytics
  - Leaderboards
  - Priority support

## 🔮 Future Enhancements

- React Native mobile app
- Push notifications
- Payment integration (Razorpay/Stripe)
- Admin dashboard
- Social features
- Offline mode
- More exercises

## 📝 License

MIT License

---

**Built for brain training enthusiasts worldwide** 🌍
