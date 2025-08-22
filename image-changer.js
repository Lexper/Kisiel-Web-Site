const images = [
    'img/lexper.webp',
    'img/lexper2.webp',
    'img/lexper3.webp',
    'img/lexper4.webp',
    'img/lexper5.webp',
    'img/lexper6.webp'
];

let currentImageIndex = 0;
const avatar = document.querySelector('.avatar');

function changeImage() {
    currentImageIndex = (currentImageIndex + 1) % images.length;
    avatar.style.opacity = '0';
    
    setTimeout(() => {
        avatar.src = images[currentImageIndex];
        avatar.style.opacity = '1';
    }, 500);
}

setInterval(changeImage, 2000); 