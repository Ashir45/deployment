// Button click alert
function showMessage() {
    alert("🚀 Welcome to your VIP DevOps Website!");
}

// Change background color randomly
function changeBackground() {
    const colors = ["#0f2027", "#203a43", "#2c5364", "#ff7e5f", "#feb47b"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.background = `linear-gradient(120deg, ${randomColor}, #203a43, #2c5364)`;
}

// Add click event to button
const btn = document.getElementById("vipButton");
btn.addEventListener("click", () => {
    showMessage();
    changeBackground();
});
