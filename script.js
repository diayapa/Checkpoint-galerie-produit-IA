// Get DOM elements
const htmlElement = document.documentElement;
const toggleButton = document.getElementById('theme-toggle');
const sunIcon = document.getElementById('sun-icon');
const moonIcon = document.getElementById('moon-icon');
const toggleText = document.getElementById('toggle-text');

// Key to store preference in localStorage
const STORAGE_KEY = 'theme-preference';

/**
 * Updates the icon, text, and the 'dark' class on the <html> element.
 * @param {boolean} isDark - True if the dark theme is active.
 */
function updateThemeUI(isDark) {
    if (isDark) {
        // Activate dark theme (the 'html.dark' CSS class applies)
        htmlElement.classList.add('dark');
        // Update button UI
        sunIcon.classList.remove('hidden');
        moonIcon.classList.add('hidden');
        toggleText.textContent = 'Thème Clair';
    } else {
        // Activate light theme (default CSS variables apply)
        htmlElement.classList.remove('dark');
        // Update button UI
        sunIcon.classList.add('hidden');
        moonIcon.classList.remove('hidden');
        toggleText.textContent = 'Thème Sombre';
    }
}

/**
 * Toggles the current theme (dark <-> light).
 */
function toggleTheme() {
    // Check if the 'dark' class is currently present
    const isDark = htmlElement.classList.contains('dark');
    const newIsDark = !isDark;
    
    // Update the user interface
    updateThemeUI(newIsDark);
    
    // Save the preference in localStorage
    localStorage.setItem(STORAGE_KEY, newIsDark ? 'dark' : 'light');
}

/**
 * Initializes the theme when the page loads.
 * The stored user preference (localStorage) takes precedence.
 * If no preference is found, the system preference (via matchMedia) is used.
 */
function initializeTheme() {
    let storedPreference = localStorage.getItem(STORAGE_KEY);
    let prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    let isDark = false;

    if (storedPreference === 'dark') {
        isDark = true;
    } else if (storedPreference === 'light') {
        isDark = false;
    } else {
        // If no preference is stored, use the system preference
        isDark = prefersDark;
    }

    updateThemeUI(isDark);
}

// 5. Initialization and Events

// 5.1. Initialize theme when the script loads
initializeTheme();

// 5.2. Event listener for the toggle button
toggleButton.addEventListener('click', toggleTheme);

// 5.3. Event listener for system preference change (only if no local preference is set)
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    // Check if the user has explicitly set a preference via the toggle button
    if (!localStorage.getItem(STORAGE_KEY)) {
         updateThemeUI(e.matches);
    }
});

// 5.4. Log message for successful loading
document.addEventListener('DOMContentLoaded', () => {
     console.log("Gallery loaded and animations ready.");
});