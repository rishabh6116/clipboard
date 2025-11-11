// disableRightClick.js
document.addEventListener('contextmenu', function (event) {
  event.preventDefault();
});

document.addEventListener('keydown', function (e) {
  // Disable F12, Ctrl+Shift+I, Ctrl+U
  if (
    e.key === "F12" ||
    (e.ctrlKey && e.shiftKey && e.key === "I") ||
    (e.ctrlKey && e.key === "U")
  ) {
    e.preventDefault();
  }
});
