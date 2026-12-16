<div align="center">

<img src="public/icon.png" alt="Kynetik app icon" width="112" />

# Kynetik
### Move with purpose. See your progress.

**The official website, interactive product guide, and legal centre for Kynetik by Bala Fitness.**

<br />

![React 18](https://img.shields.io/badge/React-18-149eca?logo=react&logoColor=white)
![Vite 5](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![Three.js](https://img.shields.io/badge/3D-React_Three_Fiber-black?logo=threedotjs)
![Framer Motion](https://img.shields.io/badge/Motion-Framer_Motion_11-ff0055)
![App status](https://img.shields.io/badge/Android_app-In_development-1e90ff)
![Store status](https://img.shields.io/badge/Stores-Coming_soon-777)

<br />

**A closer look at the app**

<img src="public/screens/home-dark.webp" alt="Kynetik home screen in dark theme" width="150" />
&nbsp;&nbsp;
<img src="public/screens/track-dark.webp" alt="Kynetik activity tracking screen" width="150" />
&nbsp;&nbsp;
<img src="public/screens/analytics-week-dark.webp" alt="Kynetik weekly analytics screen" width="150" />
&nbsp;&nbsp;
<img src="public/screens/gym.webp" alt="Kynetik gym log screen" width="150" />

<br />

[Explore the sections](#-explore-the-site) · [Run it locally](#-run-locally) · [Legal and support](#-legal-and-support)

</div>

---

> **Development status:** Kynetik is at **v0.1.0** and is **not published on any app store**. Store listings are marked “Coming soon” throughout the site. Please keep this status accurate until an official listing is live.

## ✨ Explore the site

| Section | What you'll find |
| --- | --- |
| **Interactive hero** | A draggable 3D phone that responds to scroll, with a zoom control and a flat-image fallback when WebGL is unavailable. |
| **Screenshot explorer** | Nine real app screens, theme options, scrolling previews, and a full-screen view. |
| **Feature stories** | Activity tracking, Gym Log, Pose Coach, and analytics—with illustrations clearly identified. |
| **Theme gallery** | Screenshots of the app's Dark, Light, Gen-Z, and Warm themes. |
| **How it works** | An interactive walkthrough of local saving, sign-in, sync, and analytics. |
| **Documentation** | Searchable product guide, FAQ, and reading progress. |
| **Legal centre** | Privacy Policy, Terms, Account Deletion, Data Protection Information, and Contact and Grievance pages. |
| **Appearance** | Dark and light website themes; the selection is remembered and follows system preference by default. |

### Product highlights

- Track **runs, walks, and cycling** while a session is active.
- Log strength sessions, sets, reps, weight, and effort; save templates and use a rest timer.
- Explore home workouts with **on-device Pose Coach** movement cues and repetition estimates for supported movements.
- Review Day, Week, Month, and Lifetime activity summaries.
- Save activity records on the phone first, then sync to the account when online.

> Pace, distance, calories, and other activity estimates can differ from other apps. Pose Coach is not medical advice or a safety supervisor, and automatic counting is not available for every movement.

## 🧰 Built with

- **React 18** and **Vite 5**
- **Three.js** and **React Three Fiber** for the lazy-loaded 3D phone
- **Framer Motion** for scroll reveals, with reduced-motion support
- **Lucide React** for icons
- Plain CSS design tokens in `src/styles.css`—no UI framework

## 🚀 Run locally

You'll need **Node.js 18 or newer** and npm.

```bash
git clone https://github.com/ArnavTomar18/Kynetik.git
cd Kynetik
npm install
npm run dev
```

Vite prints the local development URL after startup (usually `http://localhost:5173`).

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## 🌐 Deploy with Vercel

1. Import this repository into [Vercel](https://vercel.com/).
2. Select **Vite** or keep the detected defaults.
3. Use `npm run build` as the build command and `dist` as the output directory.
4. Deploy. Future pushes to the configured production branch can trigger deployments.

The site uses hash-based routes, including `#/legal/privacy`, so it does not require custom route rewrites.

## 🗂️ Project layout

```text
Kynetik/
├── index.html                 # Document metadata, fonts, and favicon
├── public/
│   ├── icon.png
│   ├── favicon.png
│   ├── screens/                # App screenshots used by the site
│   └── tex/                    # Cropped screenshots used as 3D textures
├── src/
│   ├── App.jsx                 # Site sections, navigation, themes, and legal routes
│   ├── Phone3D.jsx             # React Three Fiber phone
│   ├── data.js                 # Screens, flow, stores, FAQ, and documentation content
│   ├── main.jsx                # Application entry point
│   ├── styles.css              # Design tokens, layout, and responsive styles
│   └── legal/
│       ├── privacy.txt         # Privacy Policy source text
│       └── terms.txt           # Terms source text
├── package.json
└── vite.config.js
```

## ✏️ Make it yours

| To change… | Edit… |
| --- | --- |
| Documentation, FAQ, flow steps, screen captions, or store names | `src/data.js` |
| Privacy Policy or Terms | `src/legal/privacy.txt`, `src/legal/terms.txt` |
| Contact, deletion, or data-protection pages | `PAGES` in `src/App.jsx` |
| Website colors | CSS variables near the top of `src/styles.css` |
| Screenshots | Add the image under `public/screens/` and update `SCREENS` in `src/data.js` |
| 3D phone behavior | `src/Phone3D.jsx` |

### Screenshot safety checklist

- Use a test account and synthetic data.
- Blur names, email addresses, account IDs, body measurements, and other identifying details.
- Blur GPS routes and map locations before committing.
- Do not add credentials, signing keys, Firebase admin files, `.env` files, or real user data.

## 🧭 Content principles

Keep the site honest and aligned with the product:

- Don't invent store badges, reviews, awards, user counts, or accuracy claims.
- Label demo values and illustrations clearly.
- Don't claim paid plans, refunds, data export/import, wearable integrations, universal exercise recognition, or that no data leaves the phone. Routes and summaries sync to the account.
- Avoid medical, weight-loss, injury-prevention, and guaranteed-result claims. Kynetik is a fitness aid, not medical care.
- Say **“coachable movements”**—automatic rep counting is not available for every movement.
- Keep “Coming soon” store messaging until an official listing is live.

## ♿ Accessibility and performance

- Controls are designed for keyboard use, with visible focus and descriptive labels.
- Theme and selection controls expose their state to assistive technology.
- Motion responds to `prefers-reduced-motion`.
- The 3D phone is lazy-loaded and has a non-WebGL fallback.
- Layouts are designed to adapt to phone-sized screens.

## ⚖️ Legal and support

- **Contact:** [kynetik.balafitness@gmail.com](mailto:kynetik.balafitness@gmail.com)
- **Grievance Officer:** Arnav Tomar, Developer and Grievance Officer, Bala Fitness (Kynetik), Bhopal, Madhya Pradesh, India.
- **Public Privacy Policy URL (to be published):** [https://arnavtomar18.github.io/kynetik/kynetik-legal/privacy.html](https://arnavtomar18.github.io/kynetik/kynetik-legal/privacy.html)
- **Policy and Terms version:** 2026-12-15

Before any app-store submission, confirm that the public policy URL is live, provide an external account-deletion page if required by the store, and review the laws in each launch country. These documents are not a compliance certificate.

## 🗺️ Roadmap

| Status | Focus |
| --- | --- |
| **In progress** | Public policy and deletion pages, store media, and real-device checks for GPS, camera, sync, and reminders |
| **Planned** | Store submissions, issue templates, and website CI |
| **Under consideration** | Payments (requires a business decision first) |

## 🤝 Contributing

Open an issue for bugs, ideas, or documentation corrections. For a bug report, include the page, browser and device, steps to reproduce, expected and actual results, and—if useful—a sanitized screenshot.

**Please don't post security issues publicly.** Email [kynetik.balafitness@gmail.com](mailto:kynetik.balafitness@gmail.com) instead.

## 📄 License

The repository includes an [Apache License 2.0](LICENSE). The license does not grant permission to use Kynetik trademarks or brand assets.

<div align="center">

---

**Kynetik by Bala Fitness** · *Your body. Your data. Your evolution.*

</div>
