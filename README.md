 <div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:00C9A7,50:007CF0,100:7928CA&height=220&section=header&text=MEDICARE&fontSize=65&fontColor=ffffff&animation=fadeIn&fontAlignY=35&desc=Your%20Health%2C%20Our%20Priority&descAlignY=55&descSize=20" width="100%"/>

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=700&size=23&duration=2000&pause=500&color=00C9A7&center=true&vCenter=true&width=750&lines=Welcome+to+MediCare;Online+Pharmacy+Platform;Powered+by+MERN+Stack;Smart.+Secure.+Seamless.;Technology+meets+Healthcare" />

<br/>

<a href="https://pharmacy-frontend-tan.vercel.app/"><img src="https://img.shields.io/badge/LIVE_WEBSITE-00C9A7?style=for-the-badge&logo=googlechrome&logoColor=white"/></a>
<a href="https://pharmacy-admin-panel.vercel.app/"><img src="https://img.shields.io/badge/ADMIN_PANEL-6366F1?style=for-the-badge&logo=vercel&logoColor=white"/></a>

<br/><br/>

<img src="https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react"/>
<img src="https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs"/>
<img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb"/>
<img src="https://img.shields.io/badge/Stripe-Payment-635BFF?style=for-the-badge&logo=stripe"/>

</div>

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=20&duration=2500&pause=700&color=00C9A7&center=true&width=600&lines=01.+ABOUT+THE+PROJECT;A+Digital+Healthcare+Experience" />

</div>

## 💊 About MediCare

MediCare is a full-stack online pharmacy web application developed as a college mini project.

It allows users to explore medicines, manage their shopping carts, place orders and make online payments. It also provides a dedicated Admin Panel for managing medicines, inventory and customer orders.

**Our vision:** Making medicine shopping simpler through technology.

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=20&duration=2500&pause=700&color=007CF0&center=true&width=600&lines=02.+FEATURES;Everything+You+Need+In+One+Place" />

</div>

### 🛒 Customer Features

- 🔐 User authentication
- 💊 Browse available medicines
- 🔍 Medicine categories
- 🛍️ Add medicines to cart
- ➕ Update product quantities
- 💳 Stripe payment integration
- 📦 Place orders
- 📋 View order history
- 📱 Responsive design

### ⚙️ Admin Features

- 🔑 Admin authentication
- ➕ Add medicines
- 🗑️ Remove medicines
- 💊 Manage medicine inventory
- 🖼️ Upload medicine images
- 📦 View customer orders
- 🔄 Update order status

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=20&duration=2500&pause=700&color=7928CA&center=true&width=600&lines=03.+TECHNOLOGY+STACK;Built+With+Modern+Technologies" />

<br/><br/>

<img src="https://skillicons.dev/icons?i=react,nodejs,express,mongodb,js,html,css,git,github,vercel&theme=dark"/>

</div>

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| Node.js | Backend runtime |
| Express.js | REST API |
| MongoDB | Database |
| JWT | Authentication |
| Stripe | Online payments |
| Cloudinary | Image storage |
| Vercel | Deployment |

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=20&duration=2500&pause=700&color=00C9A7&center=true&width=600&lines=04.+SYSTEM+ARCHITECTURE;How+MediCare+Works" />

</div>

```text
                    💊 MEDICARE
                         |
             +-----------+-----------+
             |                       |
        CUSTOMER SIDE            ADMIN PANEL
             |                       |
         React.js UI             React.js UI
             |                       |
             +-----------+-----------+
                         |
                     REST APIs
                         |
                     Express.js
                         |
                      Node.js
                         |
            +------------+------------+
            |            |            |
         MongoDB     Cloudinary     Stripe
         Database    Images        Payments
```

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=20&duration=2500&pause=700&color=007CF0&center=true&width=600&lines=05.+PROJECT+PREVIEW;Explore+The+Application" />

</div>

### 🏠 Homepage

<!-- Add your screenshot: screenshots/home.png -->

![Homepage](screenshot/home.png)

### 💊 Medicine Collection

![Medicine Collection](screenshot/medicine.png)

### 🛒 Shopping Cart

![Shopping Cart](screenshot/shopping%20cart.png)

### ⚙️ Admin Dashboard

![Admin Dashboard](screenshot/admin%20panel.png)

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=20&duration=2500&pause=700&color=7928CA&center=true&width=600&lines=06.+INSTALLATION;Run+MediCare+On+Your+Machine" />

</div>

### 1. Clone repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd pharmacy-app
```

### 2. Install dependencies

```bash
cd backend
npm install

cd ../frontend
npm install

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

### 4. Start the application

Run each service in a separate terminal.

```bash
# Backend
npm run server

# Frontend
npm run dev

# Admin Panel
npm run dev
```

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=20&duration=2500&pause=700&color=00C9A7&center=true&width=600&lines=07.+DEPLOYMENT;Available+Online+%F0%9F%9A%80" />

</div>

| Service | Platform |
|---|---|
| Customer Website | Vercel |
| Admin Panel | Vercel |
| Backend API | Vercel |
| Database | MongoDB Atlas |
| Image Storage | Cloudinary |

**Live Links**

- [Customer Website](https://pharmacy-frontend-tan.vercel.app/)
- [Admin Panel](https://pharmacy-admin-panel.vercel.app/)
- [Backend API](https://pharmacy-backend-nu.vercel.app/)

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=20&duration=2500&pause=700&color=007CF0&center=true&width=600&lines=08.+FUTURE+ENHANCEMENTS;The+Journey+Does+Not+End+Here" />

</div>

- 📍 Real-time order tracking
- 🔔 Order notifications
- 📄 Digital prescriptions
- ❤️ Medicine wishlist
- ⭐ Customer reviews
- 🤖 AI-powered recommendations
- 📊 Advanced admin analytics
- 🔎 Advanced medicine search

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=20&duration=2500&pause=700&color=7928CA&center=true&width=600&lines=09.+ACADEMIC+PROJECT;Learning+Through+Building" />

</div>

| Detail | Information |
|---|---|
| Project Name | MediCare – Online Pharmacy Web Application |
| Project Type | College Mini Project |
| Domain | Full-Stack Web Development |
| Technology | MERN Stack |
| University | Dr. A.P.J. Abdul Kalam Technical University (AKTU), Uttar Pradesh |

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=700&size=23&duration=2000&pause=500&color=00C9A7&center=true&width=600&lines=BUILDING+IDEAS+INTO+REALITY;LEARNING.+CODING.+CREATING.;ONE+PROJECT+AT+A+TIME." />

### 👥 Meet The Team

**MediCare — Developed with ❤️ by our team**

<br/>

<a href="https://www.linkedin.com/in/kuldeep-yadav-b526b043a/"><img src="https://img.shields.io/badge/Kuldeep_Yadav-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="Kuldeep Yadav LinkedIn"/></a>
<a href="https://www.linkedin.com/in/vivek-yadav-765054318/"><img src="https://img.shields.io/badge/Vivek_Yadav-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="Vivek Yadav LinkedIn"/></a>

<br/>

<a href="https://www.linkedin.com/in/manish-kumar-696914388/"><img src="https://img.shields.io/badge/Manish_Kumar-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="Manish Kumar LinkedIn"/></a>
<a href="https://www.linkedin.com/in/slok-sharma-b213393a9/"><img src="https://img.shields.io/badge/Slok_Sharma-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="Slok Sharma LinkedIn"/></a>

<br/><br/>

<img src="https://img.shields.io/badge/FOCUS-FULL_STACK_DEVELOPMENT-00C9A7?style=for-the-badge"/>
<img src="https://img.shields.io/badge/PASSION-COLLABORATION-007CF0?style=for-the-badge"/>

<br/><br/>

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=700&size=22&duration=2000&pause=500&color=F5B700&center=true&width=600&lines=LIKE+THIS+PROJECT%3F+GIVE+IT+A+STAR+%E2%AD%90;THANKS+FOR+VISITING!+%F0%9F%9A%80;KEEP+BUILDING.+KEEP+INNOVATING." />

<br/>

<a href="https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY">
<img src="https://img.shields.io/badge/⭐_STAR_THIS_PROJECT-FFD700?style=for-the-badge&logo=github&logoColor=black"/>
</a>

<br/><br/>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:00C9A7,50:007CF0,100:7928CA&height=150&section=footer"/>

### 💊 MEDICARE — YOUR HEALTH, OUR PRIORITY.

</div>
## License & Copyright

© 2026 Kuldeep Yadav and team members (Vivek, Slok Sharma, Manish). All rights reserved.
This project is shared for viewing only. Copying or reusing the code
without written permission is not allowed. See the LICENSE file.
