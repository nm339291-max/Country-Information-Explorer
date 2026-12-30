
# 🌍 Country Information Explorer

A React-based web application that allows users to explore countries around the world with search, filters, detailed information, favourites, and country comparison features.

## 🚀 Features

- Search countries by name, capital, region, or country code.
- Filter countries by region and language.
- Sort countries by name, population, and area.
- View detailed country information.
- View country flags and basic information.
- Add countries to favourites.
- Compare up to two countries.
- User registration and login interface.
- Responsive and user-friendly interface.

## 🛠️ Technologies Used

- React.js
- JavaScript
- CSS3
- Vite
- React Router DOM
- Lucide React
- REST Countries API

## 📸 Project Screenshots

### 1. Dashboard

![Country Information Explorer Dashboard](public/screenshots/dashboard.jpeg)

### 2. Country Details

![Country Details](public/screenshots/country-details.jpeg)

### 3. Login Page

![Login Page](public/screenshots/login.jpeg)

### 4. Registration Page

![Registration Page](public/screenshots/register.jpeg)

### 5. Favourites and Compare

![Favourites and Compare](public/screenshots/favourites-compare.jpeg)

## 📂 Project Structure

```text
Country-Information-Explorer/
├── public/
│   ├── screenshots/
│   │   ├── dashboard.jpeg
│   │   ├── country-details.jpeg
│   │   ├── login.jpeg
│   │   ├── register.jpeg
│   │   └── favourites-compare.jpeg
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── pages/
│   │   ├── CountryDetails.jsx
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## 💻 Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/nm339291-max/Country-Information-Explorer.git
```

### 2. Open the project folder

```bash
cd Country-Information-Explorer
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure the API key

Create a `.env` file in the root directory and add:

```env
VITE_REST_COUNTRIES_API_KEY=YOUR_API_KEY
```

Replace `YOUR_API_KEY` with your REST Countries API key.

**Note:** Never upload your `.env` file or API key to GitHub.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 🌐 API Used

**REST Countries API**

https://restcountries.com/

Used to retrieve country information such as names, flags, population, capital, region, languages, and currencies.

## 👨‍💻 Project Information

**Project Name:** Country Information Explorer

**Project Code:** PS-46

**Project Type:** Frontend Web Development

**Framework:** React.js

**Repository:** https://github.com/nm339291-max/Country-Information-Explorer

---

Developed as part of the Full Stack Development – Front End Frameworks project.

---

## 🌐 Live Website

Visit the deployed project here:

[🚀 Open Country Information Explorer](https://country-information-explorer-eta.vercel.app/)
