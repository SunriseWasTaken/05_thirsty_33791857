# 🥤 Thirsty Student Shop

Dynamic Web Applications – Lab 5e (Extension & Submission)

A Node.js + Express + EJS web application that advertises drinks sold by The Thirsty Student Shop.
This lab demonstrates how to build dynamic websites using routing, templates, and forms.

---

## ⚙️ Features (Tasks 9 – 13)

| Task | Description | Key Files |
|------|--------------|-----------|
| **9. Add Style** | Connected an external stylesheet (`public/styles/style.css`) to give the site a cleaner look. | `style.css`, `index.js` |
| **10. List of Shops** | Added dynamic list of shop locations, managers, and addresses displayed on the About page. | `about.ejs`, `main.js` |
| **11. Survey Form** | Built a POST form for customers to share details (name, email, age, drink category, student status). | `survey.ejs`, `survey_result.ejs`, `main.js` |
| **12. Forever Process** | Configured the app to keep running on the VM using `forever start index.js`. | N/A |
| **13. links.txt** | Added a file containing the live URL of the deployed app for assessment. | `links.txt` |

---
🚀 How to Run the App

1. Install dependencies

```
npm install
```

2. Start the server locally

```
node index.js
```

The app will run at http://localhost:8000

3. Run the server on the Goldsmiths VM

```
forever start index.js
```

To confirm:

```
forever list
```
