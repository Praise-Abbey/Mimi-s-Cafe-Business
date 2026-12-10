# **Project 3 — Website for Mimi's Cafe**

## Project Overview

This project is a multi-page website for a fictional local business, **Mimi's Cafe**, a cosy neighbourhood coffee shop in Romford. The site was built as part of a web development task ranging from beginner to intermediate level, using **HTML**, **CSS**, and **JavaScript**.

The website includes:
- A homepage with a hero section and call-to-action
- A Products (menu) page
- A Take-Home Catalogue page
- An About Us page
- A Contact page with a working contact form
- Login and Register pages with client-side authentication (demo only)

## Technologies Used

- **Visual Studio Code (web and software)** - i used vs code both the software and the website to build my code.
- **HTML5** — structure and content of all pages
- **CSS3** — styling, layout (Flexbox, Grid), responsive design, dark mode
- **JavaScript (ES6+)** — form handling, login/register logic, theme toggle
- **Google Fonts / system fonts** — typography
- **Formspree** — contact form submission backend
- **localStorage** — demo user data and theme preference storage

## File Structure
![This is the image of the project folder and how the files are arranged](project-folder.png)


## Pages & Features

### 1. Homepage (`index.html`)
- Hero section with a background image (`cafe.png`), headline, and "Explore Our Menu" button
- Navigation bar with logo, links, theme toggle, Login, and Register
- Footer with quick links, address, and opening hours

### 2. Products Page (`product.html`)
- Displays the cafe menu in a responsive card grid
- Items include Latte, Cappuccino, Mocha, Matcha Latte, Tea, and Almond Croissant with prices

### 3. Catalogue Page (`catalogue.html`)
- Take-home products: espresso beans, matcha tin, loose-leaf tea, ceramic mug
- "Order via Contact" button linking to the contact page

### 4. About Us Page (`aboutus.html`)
- Brand story and values (ethically sourced, baked fresh daily, cosy community)

### 5. Contact Page (`contact.html`)
- Cafe contact details (address, phone, email, hours)
- Contact form powered by Formspree (`https://formspree.io/f/meagraza`)

### 6. Login / Register Pages
- Client-side registration and login using `localStorage`
- **Note:** This is a demo only — passwords are stored in plain text in the browser and should never be used in production

## JavaScript Functionality (`script.js`)

- **Registration:** Saves user details (name, email, password) to `localStorage` under the key `mimisUser`, then redirects to the login page
- **Login:** Compares entered email/password against the saved user; on success, sets `isLoggedIn` to `"true"` and redirects to the homepage; on failure, shows an error message
- **Theme Toggle:** Switches between light and dark mode by toggling the `dark-mode` class on `<body>`, and saves the preference in `localStorage` under the key `theme`

## CSS / Design Decisions (`style.css`)

- **Design tokens:** CSS custom properties (`--espresso`, `--caramel`, `--cream`, `--mocha`) for a consistent warm coffee-shop palette
- **Responsive layout:** Flexbox for the navbar, CSS Grid for footer, menu cards, and contact section; `clamp()` for fluid typography and logo sizing
- **Mobile-first breakpoints:** Navbar stacks vertically below 600px
- **Dark mode:** `body.dark-mode` overrides background, text, card, and input colours
- **Accessibility:** `:focus-visible` outlines on links, buttons, and inputs; `aria-label` on the theme toggle button; semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<footer>`)

## How to Run the Project

1. Download or clone the project folder.
2. Open `index.html` in any modern web browser (Chrome, Firefox, Edge, Safari).
3. No build tools or server are required — it runs as static files.

## Resources & References

- Stack Overflow — adding a favicon to a website: https://stackoverflow.com/a/35352133 (CC BY-SA 3.0)
- MDN Web Docs — CSS `margin`, `:focus-visible`, `localStorage`, ARIA attributes
- Formspree — contact form backend: https://formspree.io

## Reflection / What I Learned

I learned how to structure a multi-page website, use CSS Grid and Flexbox for responsive layouts, implement a dark mode toggle with JavaScript, and handle form validation. i also learned how complcated styling is, if you don't know what to do.

## Challenges Faced

Getting the navbar to wrap properly on small screens, fixing the invalid `margin: 40 auto` CSS rule, understanding localStorage security limitations.
I had problems with styling so i had to use bits of google (AI), i also had issues with the register and login process, integrating them into javascript.

## Future Improvements

- Replace client-side localStorage auth with a real backend (e.g., Firebase, Node.js + database)
- Add a shopping cart / order system
- Improve form validation with custom error messages
- Add more accessibility features (skip links, ARIA live regions for form errors)

## Appendix

I didn't meet some of the requirement for the HTML, CSS, JAVASCRIPT and other, but i tried my best, for the screenshots there were none, but in similarity i used versions(v) in my google drive, to record all the versions of my code. of course there were lots of trial and errors in my code, but thankfully they were all fixed.

Development environment configured successfully
