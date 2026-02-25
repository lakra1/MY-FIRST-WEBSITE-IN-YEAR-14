# Young Architect — Portfolio

A fully-featured, responsive portfolio website with premium animations, messaging system, and full-stack backend.

## Local run:

1. Install dependencies:

```bash
cd "e:\coding\html course"
npm install
```

2. Start server (with admin key):

```powershell
$env:ADMIN_KEY = 'your-secret-key'
npm start
```

Then open in browser:

- **Home**: http://localhost:3000
- **Portfolio**: http://localhost:3000/site/portfolio.html
- **Works**: http://localhost:3000/site/works.html
- **Contact**: http://localhost:3000/site/contact.html
- **Admin Messages**: http://localhost:3000/admin?key=your-secret-key

## Features

### Frontend (Premium UX/UI)

- ✅ **Scroll Reveal Animations** — Elements fade in & slide up as you scroll
- ✅ **Parallax & 3D Tilt** — Hero art moves with scroll and mouse position
- ✅ **Custom Animated Cursor** — Gradient circle that expands on hover
- ✅ **Preloader** — Animated logo reveal with loader bar
- ✅ **Typing Effect** — Lead text types out character-by-character
- ✅ **Scroll Progress Bar** — Green progress indicator at top
- ✅ **Glassmorphism UI** — Modern blur & glass effects on cards
- ✅ **Hover Micro-Interactions** — Buttons lift, cards glow, smooth transitions
- ✅ **Mobile Responsive** — Fully responsive on all screen sizes

### Backend (Contact & Messages)

- ✅ **Contact Form → JSON Persistence** — Messages saved to `data/messages.json`
- ✅ **Admin Inbox** — View all messages at `/admin?key=YOUR_KEY`
- ✅ **Key-Based Authentication** — Set `ADMIN_KEY` environment variable
- ✅ **Message Management** — Mark messages as read, reply via mailto links
- ✅ **Error Handling** — Graceful error messages for auth failures

### Deployment

- ✅ **Docker** — `Dockerfile` included for containerization
- ✅ **Procfile** — Ready for Heroku-style deployments
- ✅ **GitHub Actions** — CI/CD workflow template for Docker Hub
- ✅ **Environment-Based Config** — Uses `PORT` and `ADMIN_KEY` env vars

## Admin Messages System

### How to view messages:

1. **Set admin key** and start server:

```powershell
$env:ADMIN_KEY = 'demo123'
npm start
```

2. **Open admin inbox**:
   - Go to: `http://localhost:3000/admin?key=demo123`
   - You'll see all messages submitted via the contact form

3. **Manage messages**:
   - ✉️ View message details & sender email
   - 🔖 Mark as read/unread
   - ✉️ Reply via email button (opens mailto link)
   - 📅 Timestamp for each submission

### Message Storage:

- All messages are stored in `data/messages.json`
- Each message includes: name, email, message, timestamp, read status
- Messages persist across server restarts

## File Structure

```
.
├── server.js              # Node/Express server
├── package.json           # Dependencies
├── Dockerfile             # Docker image config
├── Procfile               # Heroku/Railway deployment
├── data/
│   └── messages.json      # Contact form submissions
└── site/
    ├── index.html         # Home page
    ├── portfolio.html     # Projects showcase
    ├── works.html         # Case studies
    ├── contact.html       # Contact form
    ├── admin.html         # Admin message inbox
    ├── css/
    │   └── styles.css     # All styles + animations
    ├── js/
    │   ├── main.js        # Animations & interactions
    │   └── admin.js       # Admin inbox logic
    └── assets/
        ├── logo.svg       # Gradient logo
        └── cover.svg      # Project card placeholder
```

## Deployment Options

### Option 1: Docker (Recommended)

```bash
docker build -t young-architect .
docker run -p 3000:3000 -e ADMIN_KEY=your-key young-architect
```

### Option 2: Render (Free tier)

1. Push code to GitHub
2. Create new web service on Render
3. Connect repo, set `ADMIN_KEY` secret
4. Deploy (uses `Dockerfile` automatically)

### Option 3: Railway

1. Import from GitHub
2. Add `ADMIN_KEY` environment variable
3. Deploy

### Option 4: Heroku (Classic)

```bash
heroku create your-app-name
heroku config:set ADMIN_KEY=your-secret
git push heroku main
```

## Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Animations**: CSS Keyframes, IntersectionObserver, requestAnimationFrame
- **Backend**: Node.js, Express.js
- **Database**: JSON file (local persistence)
- **Deployment**: Docker, Docker Compose optional
- **UI/UX**: Glassmorphism, microinteractions, custom cursor

## Environment Variables

- `PORT` — Server port (default: 3000)
- `ADMIN_KEY` — Secret key for admin access (required for `/admin` route)

## Performance

- ⚡ Optimized animations (60fps)
- 📦 Minimal dependencies (only Express)
- 🎨 CSS-first styling (no Tailwind bloat)
- 🚀 Fast page loads with lazy reveal animations

---

**Year**: © <span id="year"></span> Young Architect — Built with ambition.

Built with main-character energy. No compromises.
