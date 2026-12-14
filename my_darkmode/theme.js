// get the theme button
const theme_toggler = document.getElementById('theme_toggler');

// load the saved theme from local storage
function retrieve_theme() {
  const saved_theme = localStorage.getItem('website_theme');

  // if dark mode was saved add the class
  if (saved_theme === 'dark_mode') {
    document.body.classList.add('dark_mode');
  } else {
    document.body.classList.remove('dark_mode');
  }
}

// run it when the page loads
retrieve_theme();

// switch the theme when the button is clicked
theme_toggler.addEventListener('click', function () {
  document.body.classList.toggle('dark_mode');

  // save the new theme so it stays after a refresh
  if (document.body.classList.contains('dark_mode')) {
    localStorage.setItem('website_theme', 'dark_mode');
  } else {
    localStorage.setItem('website_theme', 'default');
  }
});

// update the theme if it changes in another tab
window.addEventListener('storage', function () {
  retrieve_theme();
});
