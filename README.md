# lift-log

Strength training tracker. Plan your training days (exercises, sets with reps and kg), then log the real results during a workout. Made for the phone, works on desktop too.

**Live app:** https://my-lift-log-app.netlify.app/

## Screenshots

<p>
  <img src="docs/screenshots/days.png" alt="Workout days list with the radio playing" width="30%">
  <img src="docs/screenshots/workout.png" alt="Workout screen with the radio playing and a set marked as done" width="30%">
  <img src="docs/screenshots/history.png" alt="History of finished workouts" width="30%">
</p>

## Features

- Sign up, log in, delete account
- Plan training days with exercises and sets, assigned to a weekday
- Run a workout: mark sets as done, adjust reps and kg
- Unsaved workout is kept as a draft on the device
- History of finished workouts
- Live radio for the workout: it keeps playing across screens until you stop it, and the phone lock screen can play and stop it (tested on iPhone)

## Tech stack

Vite, React, TypeScript, Firebase (Auth and Firestore), react-hook-form with zod, CSS Modules, Vitest and Testing Library (tests for the logic and key components). Deployed on Netlify.

## Run locally

1. `npm install`
2. Create a Firebase project with Email/Password sign in and Firestore.
3. Copy `.env.example` to `.env` and fill in your Firebase config.
4. `npm run dev`

Other commands: `npm test -- --run`, `npm run lint`, `npm run build`. Security rules are in `firestore.rules` (only the owner can read and write their data).

## Project structure

```
lift-log/
├── src/
│   ├── components/       # shared UI: Button, Field, SetRow, Layout, Navbar, ...
│   ├── features/         # one folder per feature
│   │   ├── auth/         # login, sign up, delete account
│   │   │   ├── components/
│   │   │   ├── context/
│   │   │   ├── hooks/
│   │   │   ├── schemas/  # zod schemas, types come from them
│   │   │   ├── services/ # Firebase Auth calls
│   │   │   └── utils/
│   │   ├── days/         # the training plan (same folders, no context/)
│   │   ├── workout/      # workout screen, saving a log, draft in localStorage
│   │   ├── history/      # finished workouts
│   │   └── radio/        # live radio player, shared by all signed-in screens
│   ├── hooks/            # useCollection, a generic Firestore listener hook
│   ├── pages/            # thin pages that only compose components
│   ├── routes/           # AppRoutes
│   ├── services/         # Firebase setup
│   ├── utils/            # generic pure helpers, each with a test
│   ├── App.tsx
│   └── main.tsx
├── docs/screenshots/     # images for this README
├── public/               # favicon, Netlify redirects
├── firestore.rules       # security rules, the source of truth
├── .env.example          # names of the Firebase config variables
└── CLAUDE.md             # instructions for the AI assistant
```

Every component has its own folder with its styles and its test, when it has one. Firebase calls live only in `services/`. Components and hooks never import `firebase/firestore`.

## Why I built it

I wanted an app to save my own gym results and training plans, and I use it for that. I also built it to learn how to work with an AI assistant (Claude Code) on a real project: writing clear instructions (`CLAUDE.md`), planning in small steps and reviewing every change. It was a way to refresh and strengthen my React and TypeScript too.

What I learned:

- A short, concrete plan saves more time than fast coding. Decisions are cheaper to change before the code exists.
- The first working solution is not always the simplest. Asking "is this needed?" removed a whole feature (manual reordering) in favour of a weekday field.
- AI suggestions need checking: against the library source, against a small test, against how I really use the app.
- Instructions are code too. They need to be short, consistent and updated when a decision changes.

If I started again, I would test more complex apps of this kind first and spend more time on the plan.

## Known limitations

- Reps and kg accept digits only. A decimal weight (for example 12.5) comes only from the `+` and `-` buttons.
- There is no password reset and no email verification.
- Sign up says when an email is already registered, so it is possible to check if an account exists. Accepted for a personal app.
- Deleting an account removes all data in one batch, which Firestore limits to 500 documents (about three years of training three times a week).
- The radio needs an internet connection and uses mobile data while it plays. It always joins the live broadcast, so after Stop or a pause on the lock screen it starts from what is on air now.

## License

MIT

## Credits

The workout radio plays the public live stream of [Ibiza Global Radio](https://ibizaglobalradio.com). All rights to the stream belong to the station.
