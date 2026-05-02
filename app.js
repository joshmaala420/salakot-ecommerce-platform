const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
})
let currentPosition = 0;
const track = document.getElementById('headwearTrack');

function moveSlider(direction) {
    const wrapperWidth = track.parentElement.offsetWidth;
    const itemWidth = document.querySelector('.slider-item').offsetWidth + 20; // width + gap
    const maxScroll = track.scrollWidth - wrapperWidth;

    // Calculate the new position
    currentPosition += direction * itemWidth;

    // LOOP LOGIC
    // If we go past the end, go back to the start (0)
    if (currentPosition > maxScroll + 10) { 
        currentPosition = 0;
    } 
    // If we go before the start, jump to the very end
    else if (currentPosition < 0) {
        currentPosition = maxScroll;
    }

    track.style.transform = `translateX(-${currentPosition}px)`;
}