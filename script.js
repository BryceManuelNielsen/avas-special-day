// Birthday Date: April 7th
const birthdayDate = new Date();
birthdayDate.setDate(7);
if (new Date().getMonth() === 3 && new Date().getDate() > 7) {
    birthdayDate.setFullYear(new Date().getFullYear() + 1);
} else {
    birthdayDate.setFullYear(new Date().getFullYear());
}
birthdayDate.setHours(0, 0, 0, 0);

const countdown = () => {
    const now = new Date().getTime();
    const gap = birthdayDate - now;

    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;

    const d = Math.floor(gap / day);
    const h = Math.floor((gap % day) / hour);
    const m = Math.floor((gap % hour) / minute);
    const s = Math.floor((gap % minute) / second);

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (daysEl) daysEl.innerText = d < 10 ? '0' + d : d;
    if (hoursEl) hoursEl.innerText = h < 10 ? '0' + h : h;
    if (minutesEl) minutesEl.innerText = m < 10 ? '0' + m : m;
    if (secondsEl) secondsEl.innerText = s < 10 ? '0' + s : s;

    if (gap <= 0) {
        document.getElementById('countdown').innerHTML = "<h2>It's Your Special Day! ✨</h2>";
        triggerBirthdayEffects();
    }
};

setInterval(countdown, 1000);

// Envelope Logic
const envelope = document.getElementById('envelope');
if (envelope) {
    envelope.addEventListener('click', () => {
        envelope.classList.toggle('open');
    });
}

// Carousel Logic
let slideIndex = 0;
let slideInterval;

function showSlides() {
    let slides = document.getElementsByClassName("carousel-slide");
    let dots = document.getElementsByClassName("dot");
    
    if (slides.length === 0) return;

    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove("active");
    }
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1 }
    
    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove("active-dot");
    }
    
    slides[slideIndex - 1].classList.add("active");
    dots[slideIndex - 1].classList.add("active-dot");
}

function currentSlide(n) {
    clearInterval(slideInterval);
    slideIndex = n;
    let slides = document.getElementsByClassName("carousel-slide");
    let dots = document.getElementsByClassName("dot");
    
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove("active");
    }
    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove("active-dot");
    }
    
    slides[slideIndex].classList.add("active");
    dots[slideIndex].classList.add("active-dot");
    startSlideTimer();
}

function startSlideTimer() {
    slideInterval = setInterval(showSlides, 5000); // Change image every 5 seconds
}

// Pause on hover
const carouselContainer = document.getElementById('carousel');
if (carouselContainer) {
    carouselContainer.addEventListener('mouseenter', () => clearInterval(slideInterval));
    carouselContainer.addEventListener('mouseleave', startSlideTimer);
}

startSlideTimer();

// Floating Hearts
const createHeart = () => {
    const container = document.getElementById('heart-container');
    if (!container) return;
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerText = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 2 + 3 + 's';
    heart.style.opacity = Math.random();
    heart.style.fontSize = Math.random() * 20 + 10 + 'px';
    
    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
};

setInterval(createHeart, 300);

const triggerBirthdayEffects = () => {
    for (let i = 0; i < 50; i++) {
        setTimeout(createHeart, i * 100);
    }
}
