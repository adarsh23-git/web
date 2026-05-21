function createRain() {
    const rain = document.createElement("div");
    rain.classList.add("rain");
    rain.style.left = Math.random() * window.innerWidth + "px";
    rain.style.animationDuration = (0.5 + Math.random()) + "s";
    rain.style.opacity = Math.random();
    rain.style.height = (50 + Math.random() * 100) + "px";
    document.body.appendChild(rain);
    setTimeout(() => {
        rain.remove();
    }, 2000);
}

setInterval(createRain, 50);