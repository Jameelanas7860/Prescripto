# Prescripto – Doctor Appointment Booking System

A full-stack Doctor Appointment Booking System built using the MERN Stack (MongoDB, Express.js, React.js, and Node.js). Prescripto allows patients to find doctors, book appointments, manage profiles, and make payments through an easy-to-use interface.

## 🚀 Live Demo

- Patient Frontend: https://prescripto-frontend-five-lac.vercel.app/
- Admin Panel: https://prescripto-admin-drab.vercel.app/
- Backend API: https://prescripto-backend-zeta-azure.vercel.app/

## 📌 Project Overview

Prescripto is a full-stack healthcare appointment booking application designed to simplify the process of finding doctors and scheduling medical appointments.

The application provides three separate panels:

- Patient Panel
- Doctor Panel
- Admin Panel

Each panel offers specific functionality to manage appointments, doctor profiles, and availability.

The main focus of this project was to practice full-stack development, REST API integration, authentication, database management, and responsive UI development.

## ✨ Features

### 👤 Patient Panel
- User registration and login
- Browse and search doctors
- Filter doctors by speciality
- View doctor profiles and details
- Book doctor appointments
- Manage user profile
- View and cancel appointments
- Online payment integration

### 👨‍⚕️ Doctor Panel
- Doctor login
- Manage doctor profile
- View booked appointments
- Manage appointment availability
- View earnings and appointment details

### 🛠️ Admin Panel
- Admin login
- Add new doctors
- View all doctors
- Manage doctor availability
- View all appointments
- Manage appointments

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Tailwind CSS
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Bcrypt
- Cloudinary

### Tools & Services
- Git & GitHub
- Postman
- MongoDB Atlas
- Cloudinary
- Razorpay
- Vercel

## 📂 Project Structure

text
Prescripto/
│
├── admin/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── Frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md


## ⚙️ Installation and Setup

### 1. Clone the Repository

bash
git clone https://github.com/Jameelanas7860/Prescripto.git


### 2. Open the Project Folder

bash
cd Prescripto


### 3. Setup Backend

bash
cd backend
npm install


Create a .env file inside the backend folder and add your own configuration:

env
PORT=4000
MONGODB_URI=your_mongodb_connection_string
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET_KEY=your_cloudinary_secret_key
JWT_SECRET=your_jwt_secret


Start the backend using the script configured in backend/package.json.

### 4. Setup Patient Frontend

Open a new terminal:

bash
cd Frontend
npm install


Create a .env file inside the Frontend folder:

env
VITE_BACKEND_URL=http://localhost:4000


Start the development server:

bash
npm run dev


### 5. Setup Admin Panel

Open another terminal:

bash
cd admin
npm install


Create a .env file inside the admin folder:

env
VITE_BACKEND_URL=http://localhost:4000


Start the development server:

bash
npm run dev


## 🎯 Learning Outcomes

Through this project, I improved my practical knowledge of:

- Full-stack MERN development
- React component-based architecture
- REST API development and integration
- MongoDB database management
- JWT-based authentication
- CRUD operations
- Image upload using Cloudinary
- Appointment booking and management
- Payment gateway integration
- Frontend and backend connectivity
- Deploying applications using Vercel

## 👨‍💻 Author

Anas Jameel

Frontend Developer | MERN Stack Developer

- GitHub: https://github.com/Jameelanas7860
- LinkedIn: https://linkedin.com/in/anasjameelfd/

## 📄 License

This project is created for learning and portfolio purposes.
