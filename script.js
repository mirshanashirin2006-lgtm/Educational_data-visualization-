document.addEventListener("DOMContentLoaded", function() {
    console.log("Dashboard loaded. Auto-refresh enabled.");

    // Refresh the page every 5000 milliseconds (5 seconds)
    setTimeout(function() {
        window.location.reload();
    }, 5000);
});
