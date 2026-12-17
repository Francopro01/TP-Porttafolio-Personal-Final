
// Seleccionamos el botón
const themeToggle = document.getElementById("themeToggle");

// Evento para cambiar el tema
themeToggle.addEventListener("click", function() {

    // Activamos o desactivamos el modo claro
    document.body.classList.toggle("light");

    // Cambiamos el emoji del botón
    if (document.body.classList.contains("light")) {
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }

});
