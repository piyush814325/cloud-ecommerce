# ShopCloud – E-Commerce Website
### Cloud Subject Project | HTML + CSS + JS

---

## 📁 Project Structure

```
ecommerce/
├── index.html              ← Home page
├── vercel.json             ← Vercel deployment config
├── css/
│   ├── style.css           ← Global styles (navbar, cards, buttons, footer)
│   ├── home.css            ← Hero, categories, banner styles
│   └── auth.css            ← Login / Signup page styles
├── js/
│   ├── auth.js             ← Signup, Login, Logout logic (localStorage)
│   ├── products.js         ← Product data + rendering
│   └── cart.js             ← Cart add/remove/update/checkout
└── pages/
    ├── login.html          ← Login page
    ├── signup.html         ← Signup page
    ├── products.html       ← Product listing + filter + search
    └── cart.html           ← Cart page with order summary
```

---

## 🚀 Features

- **Home Page** – Hero section, category grid, featured products, promo banner
- **Products Page** – Filter by category, live search, product cards with cart button
- **Cart Page** – Add/remove items, quantity control, order summary, checkout
- **Login Page** – Email + password auth, show/hide password, validation
- **Signup Page** – Full form with first/last name, password strength meter, terms
- **Auth State** – Navbar shows user name when logged in; logout available everywhere
- **Responsive** – Works on mobile, tablet, and desktop

---

## 🔐 Authentication

- Uses **localStorage** to store users and session (academic/demo project)
- Passwords are hashed with a simple hash function (not for production)
- On signup: validates all fields, checks for duplicate emails
- On login: verifies email + password hash match
- Session persists across page refreshes

> ⚠️ Note: For a real production app, use a backend (Node.js/Firebase) with proper hashing (bcrypt) and JWT tokens.

---

## 🌐 Deploy to Vercel

### Method 1: Vercel CLI
```bash
npm install -g vercel
cd ecommerce
vercel
```

### Method 2: Drag & Drop
1. Go to [vercel.com](https://vercel.com)
2. Click **"Add New Project"**
3. Drag the `ecommerce` folder into the upload area
4. Click **Deploy** — done!

### Method 3: GitHub
1. Push this folder to a GitHub repo
2. Connect repo on vercel.com
3. Vercel auto-detects static site and deploys

---

## 🛠 Tech Stack

| Layer      | Technology              |
|------------|-------------------------|
| Markup     | HTML5                   |
| Styling    | CSS3 (custom, no framework) |
| Logic      | Vanilla JavaScript      |
| Fonts      | Google Fonts (Playfair Display + DM Sans) |
| Icons      | Font Awesome 6          |
| Storage    | localStorage (client-side) |
| Deployment | Vercel (static hosting) |

---

© 2025 ShopCloud – Cloud Computing Subject Project
