# 📝 Simple Blog Website

A simple and clean blog website built using **Node.js, Express, EJS, HTML, CSS**, and **MongoDB**.  
Users can create blog posts with images, view all posts, read full content, edit, and delete blogs.

---

## 🚀 Features

- Create new blog posts
- Add image URL to blog posts
- View all blogs in card layout
- Read full blog content
- Edit existing blogs
- Delete blogs
- Search blogs by title/content
- Clean dark UI design

---

## 🖼️ Screenshots

### 📌 Create New Blog Page

![Create Blog Page](screenshots/create-blog.png)

### 📌 All Blog Posts Page

![All Blogs Page](screenshots/all-blogs.png)

---

## 🛠️ Tech Stack

- **Frontend:** HTML, CSS, EJS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Templating Engine:** EJS

---

## 📂 Project Structure

```
Simple-Blog-App/
│
├── public/
│   └── styles.css
│
├── views/
│   ├── index.ejs
│   ├── create.ejs
│   ├── edit.ejs
│   └── show.ejs
│
├── models/
│   └── blog.js
│
├── routes/
│   └── blogRoutes.js
│
├── screenshots/
│   ├── create-blog.png
│   └── all-blogs.png
│
├── app.js
├── package.json
└── README.md
```

---

## ⚙️ Installation & Run Locally

1. Clone the repository

```bash
git clone https://github.com/nehar17845/simple-blog-app.git
```

2. Go to project folder

```bash
cd simple-blog-app
```

3. Install dependencies

```bash
npm install
```

4. Start MongoDB  
   (make sure MongoDB is running)

5. Run the server

```bash
npm start
```

6. Open in browser

```
http://localhost:3000
```

---

## ✨ Future Improvements

- User authentication (login/signup)
- Like & comment system
- Image upload using Multer
- Pagination
- Responsive mobile design

---
