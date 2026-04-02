# Discover – Premium Tropical E-Commerce Application

A stunning, production-ready full-stack E-Commerce progressively refactored into a high-end typography-driven UI. This project features a robust modern tech stack combining a visually immersive frontend with a completely synced SQLite data backend.

![Discover E-Commerce Homepage](https://images.unsplash.com/photo-1542281286-9e0a16bb7366?q=80&w=2000)

## Overview & Thematic Progression
The application began as a simple "Stitch Store" with a standard blue e-commerce layout before undergoing a massive **UI Overhaul** to transform it into a breathtaking, typography-heavy, pill-navigated aesthetic with arched product cards echoing premium modern design languages.

## 🚀 Key Features

### 1. Aesthetic Excellence
- **Modern Typography:** Extensively utilizes `Inter` tight-kerning block texts for huge, cinematic headings.
- **Glassmorphism & Gradients:** Includes fully interactive frosted glass surfaces and overlapping aesthetic SVG nodes.
- **Unique UI Components:**
   - Separated **Pill Navigation** menus instead of standard navbar blocks.
   - Circular rotating SVG graphical action buttons.
   - Massive Arched (`rounded`) product display containers featuring translucent overlay buttons.

### 2. Formidable Auth (JWT + SQLite)
- Fully secure user registration, password encryption (bcrypt), and Login flow interacting directly with a persistent **SQLite Database** using the `Sequelize` ORM.
- Frontend uses `Zustand` (`useAuthStore`) seamlessly injecting `axios` HTTP cookies to lock down specific site features via a `<PrivateRoute>`.

### 3. Integrated Shopping & Checkout Experience
- **Cart Drawer Mechanism:** Persisted global cart management.
- **Checkout Wizard:** A sophisticated dynamic Multi-step Component:
  - Step 1: Delivery Address confirmation (auto-pulled from SQLite DB).
  - Step 2: **Mock Razorpay** staging environment with loading feedback.
  - Step 3: Success Confirmation route rendering.

### 4. Categorical Intelligence
- The database is heavily seeded (`backend/utils/seeder.js`) with specific, highly-polished imagery pulled from Unsplash corresponding perfectly to **Men**, **Women**, **Kids**, and **Accessories**.

## 🛠️ Tech Stack Explained
* **Frontend:** React.js, Vite, TailwindCSS (v3 configuration), Framer Motion, Zustand, Lucide-React.
* **Backend:** Node.js, Express.js.
* **Database:** SQLite (Relational structure via `Sequelize` replacing Mongo/Mongoose).
* **Security:** `Helmet.js`, `express-rate-limit`, `cookie-parser`, HTTPOnly JWT.

## 💻 Getting Started Locally

### 1. Installation
Clone the repository:
```bash
git clone https://github.com/shashwat-p123/E_Commerce.git
```
Then install both service modules:
```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Environment Variables
Create `.env` files in both directories.
**Backend (`backend/.env`)**
```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
JWT_SECRET=any_incredibly_secure_secret
```

### 3. Build the SQLite DB
To quickly deploy varied data, seed the initial database (Warning: Wipes current data):
```bash
cd backend
node utils/seeder.js
```
*(Creates an admin account -> `admin@stitchstore.com` : `Admin@123`)*

### 4. Run Development Servers
```bash
# Terminal 1
cd backend
npm run dev

# Terminal 2 
cd frontend
npm run dev
```

Visit **http://localhost:5173** to explore.

---
*Built with ❤️ focusing on clean, beautiful interface design.*
