// app.js
async function loadConfig() {
  const currentHour = new Date().getHours();

  // Dynamically import the theme module
  const themeModule = await import("./theme.mjs");

  if (currentHour < 18) {
    themeModule.setLightTheme();
  } else {
    themeModule.setDarkTheme();
  }
}

loadConfig();
