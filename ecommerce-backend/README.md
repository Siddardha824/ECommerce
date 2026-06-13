# ECommerce Backend

## Overview
This project is an ECommerce backend application built using Node.js and Express. It serves as the server-side component for an ECommerce platform, handling requests, managing user data, and serving static files.

## Project Structure
```
ecommerce-backend
├── src
│   ├── index.js            # Entry point of the application
│   ├── app.js              # Express application setup
│   ├── routes              # Contains route definitions
│   │   ├── index.js        # Main routes
│   │   └── api.js          # API-specific routes
│   ├── controllers         # Contains request handlers
│   │   └── homeController.js # Home page controller
│   ├── models              # Database models
│   │   └── user.js         # User model
│   ├── middleware          # Custom middleware
│   │   └── logger.js       # Logging middleware
│   ├── public              # Static files
│   │   └── home.html       # Home page HTML
│   └── config              # Configuration files
│       └── default.js      # Application configuration
├── package.json            # NPM configuration
├── .env                    # Environment variables
├── .gitignore              # Git ignore file
└── README.md               # Project documentation
```

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node package manager)

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd ecommerce-backend
   ```
3. Install the dependencies:
   ```
   npm install
   ```

### Configuration
- Create a `.env` file in the root directory and add your environment variables as needed.

### Running the Application
To start the server, run:
```
npm start
```
The application will be available at `http://localhost:3000`.

### API Documentation
Refer to the `src/routes/api.js` file for details on available API endpoints.
