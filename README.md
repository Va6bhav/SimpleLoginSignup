# Next.js Simple Signup/Login Page with MongoDB

This is a basic **Next.js** project that demonstrates a simple **signup and login system** using **MongoDB** for storage. Environment variables are used to keep sensitive data like your MongoDB connection URI secure.

## Features
- Signup page to create a new user
- Login page 
- MongoDB connection managed via `lib/mongodb.js`
- Environment variables for sensitive data

Create a .env.local file in the root directory and add your MongoDB URI:
MONGODB_URI=whateverisyourmongourl

Run the development server:
npm run dev
