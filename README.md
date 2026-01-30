# 💱 Currency Converter

A clean, professional currency converter built with **React** that converts currencies in real time with a minimal, fintech-style user experience.

The app focuses on **clarity, performance, and usability** — no unnecessary buttons, no flashy animations, just smooth and predictable behavior.

---

## ✨ Features

* 🔄 **Real-time currency conversion** (no convert button)
* 🎯 **Debounced input** for better performance
* 🌫 **Subtle fade animation on swap** (no sudden UI jumps)
* 📱 **Responsive design** (mobile & desktop)
* 🧼 **Clean and professional UI**
* ⚡ **Custom React hooks** for better code organization

---

## 🛠 Tech Stack

* **React** (functional components & hooks)
* **Tailwind CSS** (styling)
* **Framer Motion** (minimal animations)
* **Currency API** (exchange rates)

---

## 📂 Project Structure

```
src/
│── components/
│   ├── InputBox.jsx
│   └── Loader.jsx
│
│── customHooks/
│   ├── useCurrencyInfo.js
│   └── useDebounce.js
│
│── App.jsx
│── main.jsx
```

---

## 🚀 How It Works

* User enters an amount and selects a currency
* Conversion happens automatically after typing stops
* Clicking **Swap** fades inputs briefly, then switches currencies
* Output updates smoothly without extra user actions

---

## ▶️ Getting Started

1. Clone the repository
2. Install dependencies
3. Run the development server

```bash
npm install
npm run dev
```

---

## 🎯 Design Philosophy

This project follows **real-world product design principles**:

* Fewer clicks → better UX
* Predictable animations
* Clear separation between input and output
* Performance-first approach

---

## 📌 Future Improvements

* Currency number formatting (₹1,23,456.78)
* Error handling UI
* Skeleton loaders
* Accessibility enhancements

---

## 👨‍💻 Author

Built by **Nagesh Soni** as a hands-on React project focused on writing clean, scalable, and professional frontend code.

---

⭐ If you like this project, feel free to star it and use it as a reference for modern React UI patte
