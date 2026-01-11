# InkHaven Blog

A simple and elegant blogging platform built with React.

## Features
- ✅ Create, Read, Update, Delete blog posts
- ✅ Beautiful UI with Tailwind CSS
- ✅ Responsive design
- ✅ LocalStorage for data persistence

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install Tailwind CSS:
```bash
npm install -D tailwindcss
npx tailwindcss init
```

3. Configure Tailwind - Create `tailwind.config.js`:
```javascript
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

4. Add Tailwind to `src/index.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

5. Run the app:
```bash
npm start
```

## Technologies Used
- React
- Tailwind CSS
- Lucide React Icons
- LocalStorage

## Author
Your Name

## License
MIT