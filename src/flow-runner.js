// flow-runner.js
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("flow").forEach(block => {
    const code = block.textContent.trim();
    try {
      eval(code);
    } catch (err) {
      console.error("Flowvibe runtime error:", err);
    }
    block.remove();
  });
});
