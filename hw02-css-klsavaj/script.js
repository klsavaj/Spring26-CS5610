// Function to handle the theme switching
function toggleDarkAppearance() {
    var bodyElement = document.body;
    var mainTitle = document.getElementById('headline');

    // To check if the body currently has the dark-theme data attribute
    if (bodyElement.getAttribute('data-theme') === 'dark') {
        // Switch back to light mode
        bodyElement.removeAttribute('data-theme');
        mainTitle.innerText = "Krunal Savaj";
    } else {
        // Switch over to dark mode
        bodyElement.setAttribute('data-theme', 'dark');
        mainTitle.innerText = "DevOps Explorer";
    }
}

window.onload = function () {
    var themeButton = document.getElementById('theme-toggle');

    // To check if button exists on the current page to avoid errors
    if (themeButton) {
        themeButton.addEventListener('click', function () {
            toggleDarkAppearance();
            console.log("Clicked the theme button!");
        });
    }
};