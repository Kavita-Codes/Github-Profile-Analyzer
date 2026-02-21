# 🔍 GitHub Profile Analyzer

A clean and interactive web app that lets you **search any GitHub user**, analyze their profile, and view their top repositories — all in a beautiful UI.
> Built using **HTML, CSS, JavaScript + GitHub Public API**

## 🚀 Features

✅ Search GitHub users with **auto-suggestions**
✅ View profile details (avatar, bio, followers, repos)
✅ Calculate developer **level (Beginner → Pro)**
✅ Show **Top repositories with stars & language**
✅ Direct link to open GitHub profile
✅ Click **View Details → Opens repo on GitHub**
✅ Responsive design (works on mobile too)
✅ Clean GitHub-style UI
✅ No login required (uses public API)

## 🛠️ Tech Stack

* **HTML5**
* **CSS3 (Flexbox + Responsive UI)**
* **Vanilla JavaScript**
* **GitHub REST API**
* No frameworks used (Pure JS for learning clarity)

## 📦 How It Works

The app uses GitHub's public endpoints:

Search Users:
https://api.github.com/search/users?q={username}

User Details:
https://api.github.com/users/{username}

Repositories:
https://api.github.com/users/{username}/repos

All data is fetched dynamically using `fetch()`.

## 💻 Setup & Run Locally

1️⃣ Clone the repository:

```bash
git clone https://github.com/your-username/github-profile-analyzer.git
```

2️⃣ Open project folder:

```bash
cd github-profile-analyzer
```

3️⃣ Run using Live Server or open manually:

```bash
Right Click → Open with Live Server
```

OR just open:

```
index.html
```

## 📱 Responsive Design

The layout automatically adjusts for:

* Desktop 💻
* Tablet 📱
* Mobile 📲

---

## 🎯 Use Case (Why This Project Matters)

This project demonstrates:

✔ API Integration
✔ Async JavaScript
✔ Real-world data handling
✔ UI/UX structuring
✔ Search + Suggestion logic
✔ Conditional rendering
✔ Clean architecture without frameworks

Perfect for:

* Internship portfolios
* Frontend developer resume
* API handling demonstration

---

## 📸 Preview

*Add your screenshot here*

```
/assets/preview.png
```

---

## 🔮 Future Improvements

* Add contribution graph
* Show most-used languages chart
* Add dark/light theme toggle
* Pagination for repositories
* Save recent searches (LocalStorage)

---

## 📜 License

This project is open-source and free to use for learning purposes.

---

## 🙌 Author

Made with ❤️ while learning full-stack development.

**Your Name**
GitHub: https://github.com/your-username

---

⭐ If you like this project, don't forget to star the repo!
