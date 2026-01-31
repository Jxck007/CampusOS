# CampusOS AI

From admission to graduation — powered by AI.

## Tech stack

- Next.js (App Router), TypeScript, Tailwind CSS
- Lucide-react, Recharts, Framer Motion
- Auth: login with role (Student / Faculty / Admin). **Firebase-ready**: replace mock auth in `context/AuthContext.tsx` and use Firestore for roles.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Flow

1. **Public**: Home, Find Projects, Login.
2. **Login** (`/login`): Email, password, and role (Student / Faculty / Admin). Mock auth stores user in `localStorage`; wire Firebase Auth here.
3. **After login**: Nav shows role-specific links. Student → Dashboard, Find Projects, Attendance, Feed, Marketplace, Portfolio. Faculty → Dashboard, Attendance, Feed. Admin → Dashboard only.
4. **Protected routes**: `/student`, `/faculty`, `/admin` require login and matching role; otherwise redirect to `/login` or correct dashboard.

## Pages

| Route       | Page                  | Access   |
|------------|------------------------|----------|
| `/`        | Landing                | Public   |
| `/login`   | Sign in (Student/Faculty/Admin) | Public   |
| `/student` | Student Dashboard      | Student  |
| `/projects`| AI Project Recommender| Public   |
| `/attendance` | Attendance & Class Tracker | Student/Faculty |
| `/feed`    | Smart Campus Feed      | Student/Faculty |
| `/marketplace` | Peer Skill Marketplace | Student  |
| `/portfolio`  | Portfolio Builder      | Student  |
| `/faculty` | Faculty Dashboard      | Faculty  |
| `/admin`   | Admin Dashboard        | Admin    |

## Adding Firebase

- In `context/AuthContext.tsx`: replace `login()` with `signInWithEmailAndPassword(auth, email, password)`, set user from Firebase and role from Firestore/custom claims; replace `logout()` with `signOut(auth)`.
- Add `onAuthStateChanged` to sync user and clear on sign-out.
- Keep `getDashboardPath()` and role checks; backend can enforce permissions.
