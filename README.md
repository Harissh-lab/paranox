# 🐝 LocalHive

> **Bridging the gap between student ambition and local commerce.**

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Status](https://img.shields.io/badge/status-In%20Development-orange)
![Stack](https://img.shields.io/badge/stack-MERN-green)

## 📖 About The Project

**LocalHive** is a hyper-local, dual-purpose platform designed to empower university communities. It solves two critical problems in the urban student ecosystem:

1.  **For Students:** It connects them with flexible, part-time work in nearby shops, supermarkets, and cafes—eliminating the need for long commutes.
2.  **For Local Businesses:** It provides a platform to hire reliable student staff and a marketplace to sell last-minute clearance stock (preventing food waste and loss).

This is a **Role-Based Access Control (RBAC)** platform ensuring a tailored experience for Students, Business Owners, and Local Shoppers.

---

## ✨ Key Features

### 🔐 Secure & Role-Based
* **Three-Tier Authentication:** Distinct sign-up flows for **Students**, **Businesses**, and **Shoppers**.
* **Protected Routes:** Job portals are strictly locked for Student accounts only.
* **Secure Auth:** Powered by JWT/Firebase with social login integration.

### 🎓 For Students (The Workforce)
* **Map-Based Job Search:** visualize opportunities within a 1km walking radius.
* **Availability Calendar:** Set class schedules to match with compatible shifts.
* **One-Click Apply:** Streamlined application process with a unified profile.

### 🏪 For Businesses (The Hub)
* **Staff Hiring Portal:** Post vacancies and manage applicants efficiently.
* **Clearance Marketplace:** List expiring stock (e.g., bakery items, produce) for flash sales.
* **Dashboard:** A unified view for hiring and sales.

### 💳 E-Commerce & Payments
* **Flash Deals:** Public-facing page for last-minute discounts.
* **Secure Payments:** Integrated with **Razorpay/PayU** for secure transactions.
* **Click & Collect:** "Pay Online, Pickup In-Store" model to simplify logistics.

### 🎨 User Experience
* **Professional Animations:** Smooth hover effects, skeleton loaders, and on-scroll reveals (AOS).
* **Responsive Design:** Mobile-first approach for on-the-go usage.

---

## 🛠️ Tech Stack

**Frontend:**
* ![React](https://img.shields.io/badge/-React-61DAFB?logo=react&logoColor=black) **React.js** - Component-based UI.
* ![Tailwind](https://img.shields.io/badge/-Tailwind-06B6D4?logo=tailwindcss&logoColor=white) **Tailwind CSS** - Modern styling.
* **Framer Motion / AOS** - For professional animations.

**Backend:**
* ![Node](https://img.shields.io/badge/-Node.js-339933?logo=node.js&logoColor=white) **Node.js** & **Express** - Server-side logic.
* **JWT (JSON Web Tokens)** - Secure authentication.

**Database:**
* ![MongoDB](https://img.shields.io/badge/-MongoDB-47A248?logo=mongodb&logoColor=white) **MongoDB** - Flexible NoSQL database.

**Services:**
* **Google Maps API** - Geolocation and mapping.
* **Razorpay** - Payment Gateway.

---

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites
* Node.js (v14+)
* MongoDB (Local or Atlas URL)

### Installation

1.  **Clone the repo**
    ```bash
    git clone [https://github.com/yourusername/localhive.git](https://github.com/yourusername/localhive.git)
    ```
2.  **Install Dependencies (Root, Client, and Server)**
    ```bash
    npm run install-all
    ```
3.  **Configure Environment Variables**
    Create a `.env` file in the root directory:
    ```env
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_secret_key
    RAZORPAY_KEY=your_key
    GOOGLE_MAPS_KEY=your_key
    ```
4.  **Run the App**
    ```bash
    npm start
    ```

---

## 📸 Screenshots

*(Add screenshots of your Login Page, Map View, and Dashboard here)*

| Login Page | Student Dashboard | Deal Card |
|:---:|:---:|:---:|
| ![Login](url_here) | ![Student](url_here) | ![Deal](url_here) |

---

## 🛣️ Roadmap

- [x] Authentication & User Roles
- [x] Business Dashboard (Job Posting)
- [ ] Student Job Search (Map Integration)
- [ ] Payment Gateway Integration
- [ ] "Flash Sale" E-commerce Module
- [ ] Multi-language Support

---

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

---

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<p align="center">
  Built with ❤️ for the Community
</p>

