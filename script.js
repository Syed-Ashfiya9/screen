// Start logging "Loading..." every 1 second
const loader = setInterval(() => {
  console.log("Loading...");
}, 1000);

// Stop after 5 seconds and print final message
setTimeout(() => {
  clearInterval(loader);
  console.log("Loaded successfully!");
}, 5000);