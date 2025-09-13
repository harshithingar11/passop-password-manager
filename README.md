# 🔐 PassOP - Your Personal Password Manager

<div align="center">
  <img src="public/favicon.png" alt="PassOP Logo" width="100" height="100">
  
  **A secure, modern password manager built with React and MongoDB**
  
  ![React](https://img.shields.io/badge/React-19.1.0-blue?logo=react)
  ![MongoDB](https://img.shields.io/badge/MongoDB-6.16.0-green?logo=mongodb)
  ![Express](https://img.shields.io/badge/Express-5.1.0-black?logo=express)
  ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1.7-blue?logo=tailwindcss)
</div>

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Usage](#usage)
- [Security Features](#security-features)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

## 🌟 Overview

PassOP is a full-stack password manager application that helps you securely store and manage your passwords. Built with modern web technologies, it features a clean, responsive interface and robust security measures to protect your sensitive data.

## ✨ Features

### 🔒 Security Features
- **Admin Authentication**: View passwords only with admin credentials
- **Session Management**: Auto-logout after 5 minutes of inactivity
- **Password Masking**: Passwords hidden by default with bullet points
- **Custom Authentication Modal**: Beautiful, themed login interface

### 💻 User Interface
- **Modern Design**: Clean, responsive UI built with TailwindCSS
- **Interactive Elements**: Smooth hover effects and animations
- **Toast Notifications**: Real-time feedback for user actions
- **Mobile Responsive**: Works seamlessly on all device sizes

### 🛠 Functionality
- **CRUD Operations**: Create, Read, Update, Delete passwords
- **Copy to Clipboard**: One-click copying of credentials
- **URL Integration**: Direct links to websites
- **Data Persistence**: MongoDB integration for reliable storage
- **Real-time Updates**: Instant UI updates after operations

## 🚀 Tech Stack

### Frontend
- **React 19.1.0** - Modern UI library
- **Vite** - Fast build tool and development server
- **TailwindCSS** - Utility-first CSS framework
- **React Toastify** - Beautiful toast notifications
- **UUID** - Unique identifier generation

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas)
- **Git**

## 🛠 Installation

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/passop_mongo.git
cd passop_mongo
```

### 2. Install Frontend Dependencies
```bash
npm install
```

### 3. Install Backend Dependencies
```bash
cd backend
npm install
```

### 4. Environment Setup
Create a `.env` file in the `backend` directory:
```env
MONGODB_URI=mongodb://localhost:27017
DB_NAME=passop
PORT=3000
```

### 5. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# For Windows (if MongoDB is installed as a service)
net start MongoDB

# For macOS with Homebrew
brew services start mongodb-community

# For Linux
sudo systemctl start mongod
```

### 6. Run the Application

#### Start Backend Server
```bash
cd backend
npm start
```
Server will run on `http://localhost:3000`

#### Start Frontend Development Server
```bash
# In the root directory
npm run dev
```
Frontend will run on `http://localhost:5173` (or next available port)

## 🎯 Usage

### Adding a Password
1. Fill in the website URL, username, and password fields
2. Click the "Save" button
3. Your password will be securely stored in the database

### Viewing Passwords
1. Click the eye icon next to any password
2. Enter the admin password: `admin@123`
3. The password will be revealed for your current session

### Managing Passwords
- **Edit**: Click the edit icon to modify existing entries
- **Delete**: Click the delete icon to remove entries
- **Copy**: Click the copy icon to copy any field to clipboard

### Admin Features
- **Session Management**: Authentication expires after 5 minutes
- **Manual Logout**: Use the "Admin Logout" button to end session
- **Security Notifications**: Toast messages for all security events

## 🔐 Security Features

### Authentication System
- **Admin Password**: `admin@123` (configurable)
- **Session Timeout**: 5-minute automatic logout
- **Visual Security**: Passwords masked as `••••••••`

### Data Protection
- **Local Storage**: No sensitive data stored in browser
- **Secure Transmission**: All API calls properly structured
- **Error Handling**: Graceful error management

## 🌐 API Endpoints

### GET `/`
- **Description**: Retrieve all stored passwords
- **Response**: Array of password objects

### POST `/`
- **Description**: Save a new password
- **Body**: `{ site, username, password, id }`
- **Response**: Success confirmation

### DELETE `/`
- **Description**: Delete a password by ID
- **Body**: `{ id }`
- **Response**: Deletion confirmation

## 📁 Project Structure

```
passop_mongo/
├── public/                 # Static assets
│   ├── eye.png            # Eye icon for show password
│   ├── eyecross.png       # Eye-cross icon for hide password
│   ├── favicon.png        # App favicon
│   └── ...
├── src/
│   ├── components/
│   │   ├── Manager.jsx    # Main password manager component
│   │   ├── Navbar.jsx     # Navigation component
│   │   └── Footer.jsx     # Footer component
│   ├── assets/            # React assets
│   ├── App.jsx            # Main app component
│   ├── App.css            # App styles
│   ├── index.css          # Global styles
│   └── main.jsx           # Entry point
├── backend/
│   ├── server.js          # Express server
│   ├── package.json       # Backend dependencies
│   └── .env               # Environment variables
├── package.json           # Frontend dependencies
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind configuration
└── README.md              # Project documentation
```


### Main Interface
- Clean, modern design with green theme
- Responsive layout for all devices
- Interactive elements with hover effects

### Authentication Modal
- Custom-designed authentication dialog
- Consistent with app theme
- Secure password input

### Password Management
- Table view of all stored passwords
- Easy-to-use action buttons
- Real-time updates

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines
- Follow existing code style and conventions
- Add comments for complex logic
- Test your changes thoroughly
- Update documentation as needed

## 🐛 Known Issues

- MongoDB connection needs to be established before starting the server
- Admin password is currently hardcoded (future enhancement needed)
- No password strength validation (planned feature)

## 🔮 Future Enhancements

- [ ] User registration and multiple admin accounts
- [ ] Password strength meter
- [ ] Data export/import functionality
- [ ] Browser extension integration
- [ ] Two-factor authentication
- [ ] Password generation suggestions
- [ ] Advanced search and filtering
- [ ] Backup and restore features

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Harshit**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## 🙏 Acknowledgments

- React team for the amazing framework
- MongoDB for reliable data storage
- TailwindCSS for beautiful styling
- Lord Icon for beautiful icons
- All contributors and supporters

---

<div align="center">
  <p>Made with ❤️ by Harshit</p>
  <p>⭐ Star this repo if you found it helpful!</p>
</div>
