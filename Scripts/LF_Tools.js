//'propose' - A useful tool for assigning global variables on the fly.
//Adds a global variable to :root with the value specified. If the variable already exists, it is overwritten.
function propose(variable, mode) {
      document.documentElement.style.setProperty(variable, mode);
}

//These can be used to compare with the viewer's width and height to detect if the website is windowed or fullscreen.
propose("--Device_Width", screen.width);
propose("--Device_Height", screen.height);

// Shows a 'toast' with the chosen notification. Used for the 'More coming soon' notification.
function showNotification() {
  const toast = document.getElementById("Toast_Bubble");
  
  // Make it visible.
  toast.classList.remove("hidden");
  
  // Hide it again after 3 seconds (3000 milliseconds).
  setTimeout(() => {
    toast.classList.add("hidden");
  }, 3000);
}