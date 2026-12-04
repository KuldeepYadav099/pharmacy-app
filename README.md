 
<div align="center">

# 💊 MediCare – Online Pharmacy Web Application

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=700&size=28&duration=2500&pause=800&color=00C9A7&center=true&vCenter=true&width=650&lines=Welcome+to+MediCare+%F0%9F%92%8A;Your+Health%2C+Our+Priority;Smart+%E2%80%A2+Secure+%E2%80%A2+Digital+Pharmacy;Built+with+MERN+Stack+%E2%9A%A1" alt="Typing SVG" />

<p>
  <b>A Modern Full-Stack Online Pharmacy Platform</b><br/>
  Making medicine shopping simpler, smarter and more accessible.
</p>

<p>
  <a href="https://pharmacy-frontend-tan.vercel.app/">
    <img src="https://img.shields.io/badge/🌐_Live_Demo-Visit_Website-00C9A7?style=for-the-badge" />
  </a>
  <a href="https://pharmacy-admin-panel.vercel.app/">
    <img src="https://img.shields.io/badge/⚙️_Admin_Panel-Visit_Admin-6366F1?style=for-the-badge" />
  </a>
</p>

<img src="https://img.shields.io/badge/React-Frontend-61DAFB?style=flat-square&logo=react&logoColor=black"/>
<img src="https://img.shields.io/badge/Node.js-Backend-339933?style=flat-square&logo=node.js&logoColor=white"/>
<img src="https://img.shields.io/badge/Express.js-Server-000000?style=flat-square&logo=express&logoColor=white"/>
<img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=flat-square&logo=mongodb&logoColor=white"/>
<img src="https://img.shields.io/badge/Stripe-Payments-635BFF?style=flat-square&logo=stripe&logoColor=white"/>
<img src="https://img.shields.io/badge/Cloudinary-Image_Storage-3448C5?style=flat-square&logo=cloudinary&logoColor=white"/>

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:00C9A7,50:007CF0,100:7928CA&height=3&section=header" width="100%"/>

</div>

## ✨ About The Project

**MediCare** is a full-stack online pharmacy web application developed as a college mini project. It provides a digital platform where users can explore medicines, add products to their shopping cart, place orders and make online payments.

The project also includes a dedicated **Admin Panel**, allowing administrators to manage medicines, monitor orders and maintain the pharmacy inventory.

The main objective is to demonstrate how modern web technologies can be used to build a practical, responsive and user-friendly e-commerce application for the pharmaceutical domain.

> 💚 **Our Vision:** Bringing healthcare shopping closer to everyone through technology.

---

## 🚀 Live Project

| Platform | Link |
|:---|:---|
| 🌐 Customer Website | [Open MediCare](https://pharmacy-frontend-tan.vercel.app/) |
| ⚙️ Admin Panel | [Open Admin Panel](https://pharmacy-admin-panel.vercel.app/) |
| 🖥️ Backend API | [Backend Server](https://pharmacy-backend-nu.vercel.app/) |

---

## 🎯 Key Features

<table>
<tr>
<td width="50%">

### 🛒 User Features

- 🔐 Secure user authentication
- 💊 Browse available medicines
- 🔍 Explore medicine categories
- 🛍️ Add medicines to cart
- ➕ Update cart quantities
- 💳 Online payment integration
- 📦 Place medicine orders
- 📋 View order history
- 📱 Responsive user interface

</td>
<td width="50%">

### ⚙️ Admin Features

- 🔑 Admin authentication
- ➕ Add new medicines
- 🗑️ Remove medicines
- 💊 Manage medicine inventory
- 🖼️ Upload medicine images
- 📦 View customer orders
- 🔄 Update order status
- 📊 Manage pharmacy products

</td>
</tr>
</table>

---

## 🛠️ Technology Stack

This project is developed using the MERN stack along with additional services.

| Technology | Purpose |
|:---|:---|
| ⚛️ React.js | Frontend user interface |
| 🟢 Node.js | Backend runtime environment |
| 🚀 Express.js | REST API development |
| 🍃 MongoDB | Database management |
| 🔐 JWT | User authentication |
| 💳 Stripe | Online payment processing |
| ☁️ Cloudinary | Medicine image storage |
| 🎨 CSS3 | Styling and responsive design |
| ⚡ Vercel | Application deployment |

---

## 🏗️ Project Architecture

The application follows a client-server architecture.

```text
                  💊 MEDICARE
                      |
          +-----------+-----------+
          |                       |
     CUSTOMER SIDE             ADMIN SIDE
          |                       |
     React Frontend           React Admin
          |                       |
          +-----------+-----------+
                      |
                REST APIs
                      |
                Express.js
                      |
                 Node.js
                      |
          +-----------+-----------+
          |           |           |
       MongoDB     Cloudinary    Stripe
       Database    Images       Payments
```

---

## 📸 Project Preview

Explore the different sections of the MediCare application.

> Add your actual project screenshots in the `screenshots` folder and update the image paths below.

| Customer Home Page | Medicine Collection |
|:---:|:---:|
| ![Home Page](screenshots/home.png) | ![Medicines](screenshots/medicines.png) |

| Shopping Cart | Admin Dashboard |
|:---:|:---:|
| ![Cart](screenshots/cart.png) | ![Admin](screenshots/admin.png) |

---

## 📂 Folder Structure

```text
MediCare/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── context/
│       └── assets/
│
├── admin-panel/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       └── assets/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
└── README.md
```

---

## ⚙️ Installation & Setup

Want to run MediCare locally? Follow these steps.

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

```bash
cd pharmacy-app
```

### 2. Install dependencies

**Backend**

```bash
cd backend
npm install
```

**Frontend**

```bash
cd ../frontend
npm install
```

**Admin Panel**

```bash
cd ../admin-panel
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the backend directory.

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
FRONTEND_URL=http://localhost:5173
```

Use your own credentials. Never upload secret keys or passwords to GitHub.

### 4. Run the application

Start the backend:

```bash
cd backend
npm run server
```

Start the frontend:

```bash
cd frontend
npm run dev
```

Start the admin panel:

```bash
cd admin-panel
npm run dev
```

---

## 🔒 Security & Reliability

- JWT-based authentication.
- Protected API routes.
- Environment variables for sensitive credentials.
- Server-side order and payment processing.
- MongoDB database integration.
- Cloud-based image storage.

---

## 🌍 Deployment

The application is deployed using **Vercel**, with MongoDB Atlas for database management and Cloudinary for medicine image storage.

| Component | Deployment |
|:---|:---|
| Frontend | Vercel |
| Admin Panel | Vercel |
| Backend | Vercel |
| Database | MongoDB Atlas |
| Image Storage | Cloudinary |

---

## 🎓 Academic Project Information

| Detail | Information |
|:---|:---|
| Project Name | MediCare – Online Pharmacy Web Application |
| Project Type | Mini Project |
| Domain | Full-Stack Web Development |
| Technology | MERN Stack |
| University | Dr. A.P.J. Abdul Kalam Technical University (AKTU), Uttar Pradesh |
| Purpose | Academic Learning & Practical Implementation |

---

## 💡 Future Enhancements

Some ideas that can make MediCare even better:

- 📍 Real-time order tracking
- 🔔 Order notification system
- 📄 Digital prescriptions
- ❤️ Medicine wishlist
- ⭐ Customer reviews and ratings
- 🤖 AI-powered medicine recommendations
- 📊 Advanced admin analytics
- 🔎 Improved medicine search and filtering

---

## 👨‍💻 Developer

<div align="center">

### Developed with ❤️ and ☕

**A Student Developer**

Building practical projects, learning new technologies and turning ideas into reality.

</div>

---

## ⭐ Support

If you find this project interesting, consider giving it a ⭐ on GitHub.

Your support motivates me to learn, build and create more projects!

<div align="center">

### 💊 MediCare – Your Health, Our Priority.

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:00C9A7,50:007CF0,100:7928CA&height=120&section=footer"/>

**Thanks for visiting! Happy Coding! 🚀**

</div>
