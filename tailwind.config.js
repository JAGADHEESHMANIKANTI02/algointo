/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#f8f9fb',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                'card': '0 2px 5px rgba(0, 0, 0, 0.05)',
                'input': '0 1px 2px rgba(0, 0, 0, 0.05)',
            }
        },
    },
    plugins: [],
}
