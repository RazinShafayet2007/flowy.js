// src/expose-globals.js

// Wait until FlowVibe is loaded
document.addEventListener('DOMContentLoaded', () => {
  if (window.FlowVibe) {
    Object.entries(window.FlowVibe).forEach(([key, value]) => {
      window[key] = value;
    });
  } else {
    console.error('FlowVibe is not loaded yet!');
  }
});
