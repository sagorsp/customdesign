// tailwind.config.js
import daisyui from 'daisyui';

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        heading: ['Montserrat', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to right, #005f73, #0a9396, #94d2bd, #e9d8a6, #ee9b00)',
      }
    },
  },
  plugins: [
    daisyui,
  ],
  daisyui: {
    themes: [
      {
        mytheme: {
          "primary": "#ee9b00",
          "secondary": "#94d2bd",
          "accent": "#0a9396",
          "neutral": "#3d4451",
          "base-100": "#ffffff", 
        },
      },
       "light", 
    ],
     base: true, 
     styled: true, 
     utils: true, 
     logs: true, 
     themeRoot: ":root", 
     darkTheme: "dark", 
  },
}