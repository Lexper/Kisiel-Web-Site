const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const phpKeywords = [
    '<?php',
    'function()',
    'class',
    'public',
    'private',
    'protected',
    'static',
    'return',
    'if()',
    'else',
    'while()',
    'for()',
    'foreach()',
    'array()',
    'string',
    'int',
    'bool',
    'null',
    'true',
    'false',
    'echo',
    'print',
    'require',
    'include',
    'namespace',
    'use',
    'extends',
    'implements',
    'interface',
    'abstract',
    'final',
    'const',
    'var',
    'global',
    'try',
    'catch',
    'throw',
    'new',
    'this',
    'self',
    'parent'
];

const fontSize = 20;
const columns = canvas.width/(fontSize * 2);

const rainDrops = [];

for( let x = 0; x < columns; x++ ) {
    rainDrops[x] = 1;
}

const draw = () => {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#0f0';
    ctx.font = fontSize + 'px monospace';

    for(let i = 0; i < rainDrops.length; i++) {
        const text = phpKeywords[Math.floor(Math.random() * phpKeywords.length)];
        ctx.fillText(text, i*fontSize*2, rainDrops[i]*fontSize);
        
        if(rainDrops[i]*fontSize > canvas.height && Math.random() > 0.975){
            rainDrops[i] = 0;
        }
        rainDrops[i]++;
    }
};

setInterval(draw, 30);

const texts = [
    "Merhaba, Ben Lexper & Arda",
    "Web Developer",
    "Backend Developer",
    "Problem Solver",
];

let currentTextIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;
const typingSpeed = 100;

function type() {
    const currentText = texts[currentTextIndex];
    
    if (isDeleting) {
        document.getElementById('typing-text').textContent = currentText.substring(0, currentCharIndex - 1);
        currentCharIndex--;
    } else {
        document.getElementById('typing-text').textContent = currentText.substring(0, currentCharIndex + 1);
        currentCharIndex++;
    }

    if (!isDeleting && currentCharIndex === currentText.length) {
        isDeleting = true;
        setTimeout(type, typingSpeed * 2);
    } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentTextIndex = (currentTextIndex + 1) % texts.length;
        setTimeout(type, typingSpeed);
    } else {
        setTimeout(type, typingSpeed);
    }
}

type();

document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
});

document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navbar = document.querySelector('.navbar');
    const scrollToTopBtn = document.getElementById('scrollToTop');
    const sections = document.querySelectorAll('section[id], div[id]');
    const navItems = document.querySelectorAll('.nav-links a');

    // Yukarı çıkma butonu
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }

        // Aktif menüyü güncelle
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === '#' + current) {
                item.classList.add('active');
            }
        });
    });

    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    navToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });

    // Menü linklerine tıklandığında menüyü kapat ve scroll pozisyonunu ayarla
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            navLinks.classList.remove('active');
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

    // S
    // Sayfa yüklendiğinde varsayılan olarak "home" menüsünü aktif etayfa yüklendiğinde scroll pozisyonunu kontrol et