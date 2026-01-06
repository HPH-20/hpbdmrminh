// Cấu hình hạt bụi kim cương (Particles)
particlesJS("particles-js", {
    "particles": {
        "number": { "value": 80 },
        "color": { "value": "#d4af37" },
        "shape": { "type": "circle" },
        "opacity": { "value": 0.5 },
        "size": { "value": 3 },
        "move": { "enable": true, "speed": 1 }
    }
});

const startBtn = document.getElementById('start-btn');
const introOverlay = document.getElementById('intro-overlay');
const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-toggle');

// Xử lý khi bắt đầu
startBtn.addEventListener('click', () => {
    introOverlay.style.transform = 'translateY(-100%)';
    music.play();
    
    // Hiệu ứng pháo hoa giấy đẳng cấp
    launchConfetti();
    
    // Animation cho các thành phần bằng GSAP
    gsap.from(".premium-card", { duration: 1.5, y: 100, opacity: 0, ease: "power4.out", delay: 0.5 });
});

// Điều khiển nhạc
let playing = true;
musicBtn.addEventListener('click', () => {
    if (playing) {
        music.pause();
        musicBtn.querySelector('.text').innerText = "Tạm dừng";
    } else {
        music.play();
        musicBtn.querySelector('.text').innerText = "Bật nhạc";
    }
    playing = !playing;
});

function launchConfetti() {
    var count = 200;
    var defaults = { origin: { y: 0.7 } };

    function fire(particleRatio, opts) {
        confetti(Object.assign({}, defaults, opts, {
            particleCount: Math.floor(count * particleRatio)
        }));
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
}