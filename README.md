# 📦 LocalBox Miner

LocalBox Miner is a simple React-based offline data management application. This project is created for learning purposes to understand how React handles state, events, component communication, CRUD operations, and browser localStorage without using any backend or API.

The entire application works offline and stores data directly inside the browser using **localStorage**.

---

## 🎯 Project Objective

The main goal of this project is to:

* Learn React state management using `useState`
* Understand component-based architecture
* Perform CRUD operations (Create, Read, Update, Delete)
* Work with browser `localStorage`
* Handle events like click, submit, and input change
* Practice conditional rendering in React

---

## 🧱 Project Structure

```
src/
├── components/
│   ├── RecordForm.jsx
│   ├── RecordList.jsx
│   └── RecordRow.jsx
├── App.jsx
├── main.jsx
├── App.css
└── index.css
```

---

## 🧩 Components Description

### 1️⃣ App.jsx

* Main component of the application
* Holds the central state of records
* Handles add, update, delete operations
* Syncs data with `localStorage`

### 2️⃣ RecordForm.jsx

* Used to add and edit records
* Uses controlled inputs
* Performs basic form validation
* Switches between Add and Edit mode

### 3️⃣ RecordList.jsx

* Displays all records in a table format
* Shows message when no records are available

### 4️⃣ RecordRow.jsx

* Renders individual record row
* Contains Edit and Delete buttons
* Demonstrates passing arguments to event handlers

---

## 🎛️ Features

* ➕ Add new records
* ✏️ Edit existing records
* 🗑️ Delete single record
* 🧹 Clear all records
* 💾 Data stored permanently using localStorage
* 🔄 UI updates instantly without page reload

---

## 📦 Local Storage Usage

* Records are saved as JSON in browser localStorage
* Data loads automatically when the application starts
* No backend or API is required

---


---

## 🧠 Concepts Covered

* React Functional Components
* useState & useEffect hooks
* Event handling in React
* Passing data between components (props)
* Conditional rendering
* localStorage integration

---

---

## 🎓 Learning Outcome

This project helps beginners understand how real-world React applications manage data locally and build interactive dashboards without relying on backend services.

---

## ✍️ Author

Student Project – React Learning Module

---

## ✅ Note

This project is created for educational purposes and demonstrates basic React concepts in a simple and understandable way.
screenshort

<img width="1363" height="687" alt="Screenshot 2" src="https://github.com/user-attachments/assets/fdd68fcd-7697-495d-b3b3-809a4296eb69" />
<img width="1364" height="687" alt="Screenshot 1" src="https://github.com/user-attachments/assets/0f4b1afb-697a-4a12-911c-198e41c234b9" />

