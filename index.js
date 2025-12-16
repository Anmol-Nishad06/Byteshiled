// Simple welcome animation effect
window.onload = () => {
    document.querySelector(".hero h1").style.opacity = 0;
    setTimeout(() => {
        document.querySelector(".hero h1").style.transition = "1s";
        document.querySelector(".hero h1").style.opacity = 1;
    }, 300);
};

