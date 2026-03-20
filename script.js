// Welcome message
window.onload = function () {
    alert("Welcome to ABC College 🎓");
};

// Change heading color when clicked
document.querySelectorAll("h2").forEach(item => {
    item.addEventListener("click", function () {
        this.style.color = "orange";
    });
});

// Highlight list items when clicked
document.querySelectorAll("ul li").forEach(item => {
    item.addEventListener("click", function () {
        this.style.fontWeight = "bold";
    });
});