# Homework 02 - Portfolio Site
**Author:** Krunal Savaj  
**Course:** Web Development (HW02)

### Requirements Met:
1. **2 Pages & Navigation**: I created `index.html` (Home/Bio) and `projects.html` (Work). Both pages use a sticky navigation bar so one can move between them easily.
2. **Creative Styling**: I used a custom "dot grid" background and specific hover effects on my project cards to make the site feel interactive.
3. **Responsive Design**: I used Media Queries to make sure the site looks good on phones. If one shrinks the screen, the "About Me" grid stacks vertically, and the font sizes adjust so they don not overflow.
4. **Advanced CSS (Parallax)**: In the Hero section of the home page, I used `background-attachment: fixed`. This creates a parallax effect where the background pattern stays in place while you scroll the text over it.
5. **JavaScript DOM Manipulation**: I wrote a script that listens for a button click to toggle a "Dark Mode." It changes the CSS variables for the background/text colors and also changes the main `h1` text dynamically.

---

### How to Run This Project

1. **Option 1 (Quick):** Locate the `index.html` file in the folder and double-click it. It will open in the default web browser.
2. **Option 2 (VS Code - Recommended):** - Open the project folder in VS Code.
   - If you have the **Live Server** extension installed, click "Go Live" at the bottom right of the window.
   - This will launch the site at `http://127.0.0.1:5500`.

---

### Notes
I decided to use CSS Variables (`:root`) for the colors because it made implementing the Dark Mode toggle much cleaner in the JavaScript. All project links in the `projects.html` file point to my actual GitHub repositories.