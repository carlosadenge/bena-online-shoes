# Bena Online Shoes 👟

### A Full-Stack E-Commerce Web Application

Bena Online Shoes is a full-stack e-commerce application designed to make online shoe shopping simple and convenient. The platform allows customers to browse shoes, explore available products, manage their shopping carts, and place orders online.

The application also includes an administrative system for managing products, inventory, and customer orders.

This project demonstrates my practical application of full-stack web development, REST API development, database management, authentication, and frontend integration.

---

## 🚀 Features

### Customer Features
- User registration and secure login.
- Browse available shoes.
- Search and filter products by category, brand, size, and price.
- View individual shoe details.
- Add products to a shopping cart.
- Update quantities and remove cart items.
- Persistent shopping cart using Local Storage.
- Secure checkout for authenticated customers.
- Place orders using Cash on Delivery.
- View personal order history.
- Receive order confirmation through the application.

### Admin Features
- Secure administrator authentication.
- Add new shoe products.
- Edit existing products.
- Delete products.
- Upload product images.
- Manage product stock and available sizes.
- View customer orders.
- Filter orders by status.
- Update order statuses.
- Automatic stock adjustments when orders are placed or cancelled.
- Email notifications for new orders.

---

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- JavaScript (ES6+)
- React Router
- HTML5
- CSS3
- Context API
- Local Storage

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST APIs
- JSON Web Tokens (JWT)
- bcryptjs
- Multer

### Third-Party Services
- Cloudinary – Product image storage and management.
- Brevo – Email notifications.

### Development Tools
- Git
- GitHub
- npm
- ESLint
- Vitest

---

## 🏗️ Project Architecture

The application follows a client-server architecture.

- **Frontend:** Handles the user interface, navigation, authentication state, and shopping cart.
- **Backend:** Provides REST API endpoints, handles authentication, processes orders, and manages business logic.
- **Database:** MongoDB stores user accounts, shoe products, and customer orders.
- **Cloudinary:** Handles product image uploads.
- **Brevo:** Sends email notifications when new orders are placed.

---

## 📂 Project Structure

```text
bena-online-shoes/
│
├── backend/
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   └── logger.js
│   │
│   ├── models/
│   │   ├── Order.js
│   │   ├── Shoe.js
│   │   └── User.js
│   │
│   ├── routes/
│   │   ├── auth.js
│   │   ├── orders.js
│   │   ├── shoes.js
│   │   └── upload.js
│   │
│   ├── utils/
│   │   └── notify.js
│   │
│   ├── package.json
│   ├── seedAdmin.js
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   │   └── admin/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/carlosadenge/bena-online-shoes.git
```

### 2. Navigate into the Project

```bash
cd bena-online-shoes
```

### 3. Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
CLIENT_URL=http://localhost:5173

ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

BREVO_API_KEY=your_brevo_api_key
ALERT_FROM_EMAIL=your_verified_sender_email
ALERT_TO_EMAIL=your_notification_email
```

Start the backend server:

```bash
node server.js
```

The backend will run on:

```text
http://localhost:5000
```

### 4. Set Up the Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the development server:

```bash
npm run dev
```

Open the application at:

```text
http://localhost:5173
```

### 5. Create an Administrator Account

From the backend directory, run:

```bash
node seedAdmin.js
```

Make sure the administrator credentials are configured in the backend `.env` file first.

---

## 🔌 API Endpoints

The backend exposes REST API endpoints for authentication, products, orders, and image uploads.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a customer |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/shoes` | Retrieve shoes |
| GET | `/api/shoes/:id` | Retrieve a shoe |
| POST | `/api/shoes` | Add a shoe (Admin) |
| PUT | `/api/shoes/:id` | Update a shoe (Admin) |
| DELETE | `/api/shoes/:id` | Delete a shoe (Admin) |
| POST | `/api/orders` | Place an order |
| GET | `/api/orders/mine` | Retrieve personal orders |
| GET | `/api/orders` | Retrieve all orders (Admin) |
| PUT | `/api/orders/:id/status` | Update order status (Admin) |
| POST | `/api/upload` | Upload product image (Admin) |

Protected endpoints require valid authentication, while administrative endpoints additionally require administrator privileges.

---

## 🧪 Testing

The frontend includes automated tests using Vitest.

To run the frontend tests:

```bash
cd frontend
npm test
```

To run the frontend linter:

```bash
npm run lint
```

To generate a production frontend build:

```bash
npm run build
```

---

## 🔐 Security

Security measures implemented in this project include:

- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected customer routes.
- Role-based administrator authorization.
- Server-side product stock validation.
- Server-side order price calculation.
- Image upload type and file-size restrictions.
- Environment variables for sensitive configuration.

---

## 🎯 Learning Outcomes

Building this project strengthened my practical understanding of:

- Full-stack application development.
- Building and integrating REST APIs.
- React component architecture and state management.
- Authentication and authorization.
- MongoDB database design and Mongoose models.
- Managing application data across frontend and backend.
- Handling product inventory and order workflows.
- Working with third-party services.
- Debugging, testing, and maintaining application code.
- Using Git and GitHub for version control.

---

## 👨‍💻 Developer

**Carlos Adenge**

Aspiring Full-Stack Developer passionate about building practical web applications and continuously improving my software development skills.

- GitHub: https://github.com/carlosadenge
- Project Repository: https://github.com/carlosadenge/bena-online-shoes

---

⭐ If you find this project interesting, feel free to explore the repository and connect with me.

**Built with dedication, curiosity, and a passion for software development.**
