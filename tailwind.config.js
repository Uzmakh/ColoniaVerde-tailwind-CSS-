/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        'bg-cart': '#239F93',
        'color-white': '#fff',
        'address-section': '#EAF3F5',
      },
      fontFamily: {
        'text-font': "Red Hat Display",
        'myfont': "Oswald",
      }
    },
   
  },
 
  plugins: [],
}

