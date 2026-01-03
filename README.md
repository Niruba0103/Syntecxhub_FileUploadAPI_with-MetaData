# 📁 File Upload API with Metadata (User Profile System)

A backend REST API built with **Node.js, Express, MongoDB, and Multer** that allows users to upload, update, delete, and view profile pictures with full metadata handling and validation.

---

## 🚀 Features

* Create users
* Upload profile picture for a user
* Store image metadata in MongoDB
* Update profile picture (old image auto-deleted)
* Delete profile picture
* Serve images via public URL
* Validate file type (JPG, JPEG, PNG)
* Restrict file size (max 2MB)

---

## 🛠️ Tech Stack

* **Node.js**
* **Express.js**
* **MongoDB + Mongoose**
* **Multer** (file uploads)
* **dotenv**
* **Git & GitHub**

---

## 📂 Project Structure

```
Syntecxhub_FileUploadAPI/
│
├── uploads/            # Uploaded images (ignored in git)
├── models/
│   └── User.js
├── routes/
│   └── userRoutes.js
├── middleware/
│   └── upload.js
├── app.js
├── .env                # Environment variables (ignored)
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/Syntecxhub_FileUploadAPI.git
cd Syntecxhub_FileUploadAPI
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Create `.env` file

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/userProfileDB
```

### 4️⃣ Start MongoDB

Make sure MongoDB is running locally.

### 5️⃣ Run the server

```bash
node app.js
```

or

```bash
npm run dev
```

---

## 🔗 API Endpoints

### ➕ Create User

**POST**

```
/api/users
```

Body (JSON):

```json
{
  "name": "Niruba",
  "email": "niruba@gmail.com"
}
```

---

### 📤 Upload / Update Profile Picture

**PUT**

```
/api/users/:id/profile-picture
```

Body → `form-data`

| Key   | Type | Value     |
| ----- | ---- | --------- |
| image | File | jpg / png |

---

### 🗑️ Delete Profile Picture

**DELETE**

```
/api/users/:id/profile-picture
```

---

### 🌐 View Image

```
http://localhost:5000/uploads/filename.png
```

---

## ✅ File Validation Rules

* Allowed types: `jpg`, `jpeg`, `png`
* Max file size: **2MB**
* Other file types are rejected

---

## 🧠 How It Works (Short Explanation)

* Multer handles multipart file uploads.
* Uploaded files are stored in the `uploads/` folder.
* Image metadata (filename, size, mimetype, path, URL) is stored in the user document.
* Old images are deleted automatically when updating.
* Images are served using Express static middleware.

---

## 💼 Use Case

This project demonstrates real-world backend skills including:

* RESTful API design
* File upload handling
* MongoDB schema design
* Middleware usage
* Input validation
* Clean project structure

Ideal for **internships, interviews, and backend portfolios**.

---

## 📌 Author

**Niruba Ninmathirasa**
Backend Developer Intern
GitHub: [https://github.com/YOUR_USERNAME]
(https://github.com/Niruba0103)

