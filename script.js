const btn = document.getElementById('btnMagic');
const audio = document.getElementById('carol');
const input = document.getElementById('userName');
const inputSection = document.getElementById('input-section');
const messageContainer = document.getElementById('messageContainer');
const greetingText = document.getElementById('personalizedGreeting');
const wishText = document.querySelector('.wish-text');
const giftButton = document.getElementById('giftButton');
const photoModal = document.getElementById('photoModal');
const closeModal = document.getElementById('closeModal');

let slideIndex = 1;

btn.addEventListener('click', () => {
    const rawName = input.value.trim();
    if (rawName !== "") {
        const formattedName = rawName.charAt(0).toUpperCase() + rawName.slice(1).toLowerCase();
        const nameLow = formattedName.toLowerCase();

        // --- SOLUCIÓN PARA EL AUDIO ---
        // Intentamos reproducir inmediatamente tras el clic
        audio.play().then(() => {
            console.log("Reproducción iniciada");
        }).catch(error => {
            console.log("El navegador bloqueó el audio inicial, reintentando...");
            // Si falla, lo intentamos de nuevo tras un breve delay
            setTimeout(() => audio.play(), 100);
        });
        audio.volume = 0.5;
        // ------------------------------

        inputSection.style.display = 'none';
        greetingText.innerText = `¡Feliz 2026, ${formattedName}!`;
        
        if (nameLow === "ceci" || nameLow === "cecilia") {
            wishText.innerText = "Por un año más a tu lado. Sigamos sumando momentos increíbles juntos.";
        } else {
            wishText.innerText = "Que este nuevo año te traiga salud, éxito y muchísimos momentos felices.";
        }

        messageContainer.classList.remove('hidden');
    } else {
        alert("Por favor, introduce tu nombre.");
    }
});

// Funciones del Slider
function showSlides(n) {
    let slides = document.getElementsByClassName("slide");
    if (n > slides.length) {slideIndex = 1}
    if (n < 1) {slideIndex = slides.length}
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    if(slides[slideIndex-1]) {
        slides[slideIndex-1].style.display = "block";
    }
}

function changeSlide(n) {
    showSlides(slideIndex += n);
}

giftButton.addEventListener('click', () => {
    photoModal.classList.remove('hidden');
    showSlides(slideIndex);
});

closeModal.addEventListener('click', () => {
    photoModal.classList.add('hidden');
});

window.addEventListener('click', (e) => {
    if (e.target === photoModal) photoModal.classList.add('hidden');
});