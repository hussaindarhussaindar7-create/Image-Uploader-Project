# Image Uploader Project

A small Node.js and Express app for uploading images. Files are handled with Multer, stored on Cloudinary, and the uploaded image is shown back to the user.

## Features

- Upload an image through a web form
- Store uploaded images on Cloudinary
- Display the uploaded image after a successful upload
- Server-rendered pages with EJS

## Tech Stack

- Node.js and Express
- Multer for file handling
- Cloudinary for image storage
- EJS templates

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Configure your own Cloudinary credentials through environment variables before running the app. Never commit real credential values.

3. Start the server:

   ```bash
   node server.js
   ```

   The app runs on `http://localhost:3000` by default.

## Author

**Hussain Dar** — [LinkedIn](https://www.linkedin.com/in/hussain-dar/)
