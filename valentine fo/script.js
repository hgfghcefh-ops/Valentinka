=// script.js
// Переменные
let heartCount = 0;
const secretMessages = [
    "Сонечка, ты — мое самое большое счастье. Каждый день с тобой — это праздник, и я благодарен за каждое мгновение, проведённое вместе.",
    "Твоя улыбка способна осветить самый тёмный день. Твой смех — самая прекрасная музыка, которую я когда-либо слышал.",
    "Когда я смотрю в твои глаза, я вижу наше будущее — светлое, счастливое и наполненное любовью.",
    "Ты — та самая, о которой я мечтал всю жизнь. С тобой я нашёл то, что искал всегда.",
    "Спасибо тебе за то, что ты есть. За твою доброту, нежность и бесконечное тепло, которое ты даришь."
];

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    // Скрываем экран загрузки
    setTimeout(() => {
        const loadingScreen = document.getElementById('loadingScreen');
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            document.querySelector('.container').style.opacity = '1';
        }, 500);
    }, 2000);

    // Загружаем сохранённые сердечки
    heartCount = parseInt(localStorage.getItem('valentineHearts')) || 0;
    updateHeartCounter();

    // Инициализация анимаций появления
    initRevealAnimations();

    // Инициализация печатной машинки
    initTypewriter();

    // Добавляем возможность закрыть секретное окно по клику на фон
    document.getElementById('secretModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeSecret();
        }
    });
});

// Анимация появления блоков
function initRevealAnimations() {
    const revealBlocks = document.querySelectorAll('.reveal-block');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');

                    if (entry.target.classList.contains('particle-reveal')) {
                        createParticleEffect(entry.target);
                    }
                }, entry.target.dataset.delay || 0);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealBlocks.forEach((block, index) => {
        block.dataset.delay = index * 300;
        observer.observe(block);
    });
}

// Эффект печатной машинки
function initTypewriter() {
    const messageElement = document.getElementById('loveMessage');
    const fullMessage = `Ты — самое прекрасное, что случилось в моей жизни. Каждый раз, когда ты рядом, мир становится ярче, а проблемы кажутся мелкими. Твоя улыбка — мой самый любимый вид искусства, а твой смех — самая прекрасная симфония. Я благодарен за каждое мгновение с тобой и с нетерпением жду нашего будущего вместе.`;

    let i = 0;
    function typeWriter() {
        if (i < fullMessage.length) {
            messageElement.textContent += fullMessage.charAt(i);
            i++;
            setTimeout(typeWriter, Math.random() * 50 + 30);
        }
    }

    setTimeout(typeWriter, 1000);
}

// Эффект частиц при появлении элемента
function createParticleEffect(element) {
    const rect = element.getBoundingClientRect();
    for (let i = 0; i < 10; i++) {
        createParticle(
            rect.left + rect.width / 2,
            rect.top + rect.height / 2,
            element
        );
    }
}

// Создание частицы
function createParticle(x, y, parent) {
    const particle = document.createElement('div');
    particle.innerHTML = '❤️';
    particle.classList.add('particle');

    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 100 + 50;
    const tx = Math.cos(angle);
    const ty = Math.sin(angle);

    particle.style.cssText = `
        left: ${x}px;
        top: ${y}px;
        --tx: ${tx};
        --ty: ${ty};
        color: #ff2a8d;
        font-size: ${Math.random() * 20 + 15}px;
        z-index: 1000;
        filter: drop-shadow(0 0 5px #ff2a8d);
    `;

    document.body.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 1000);
}

// Функция добавления сердечка
function addHeart() {
    heartCount++;
    updateHeartCounter();
    localStorage.setItem('valentineHearts', heartCount);

    createFlyingHeart();
    checkAchievements();
}

// Создание летающего сердечка
function createFlyingHeart() {
    const button = event?.target.closest('.glow-button') || document.querySelector('.glow-button');
    const rect = button.getBoundingClientRect();

    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.cssText = `
        position: fixed;
        font-size: 2rem;
        color: #ff2a8d;
        left: ${rect.left + rect.width / 2}px;
        top: ${rect.top}px;
        z-index: 10000;
        pointer-events: none;
        animation: heartFly 1.5s ease-out forwards;
        filter: drop-shadow(0 0 10px #ff2a8d);
    `;

    const style = document.createElement('style');
    style.textContent = `
        @keyframes heartFly {
            0% {
                transform: translate(0, 0) scale(1) rotate(0deg);
                opacity: 1;
            }
            70% {
                opacity: 1;
            }
            100% {
                transform: translate(${Math.random() * 200 - 100}px, -150px) scale(0) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
        style.remove();
    }, 1500);
}

// Обновление счётчика
function updateHeartCounter() {
    const counter = document.getElementById('heartCounter');
    counter.textContent = heartCount;

    counter.style.transform = 'scale(1.2)';
    setTimeout(() => {
        counter.style.transform = 'scale(1)';
    }, 200);
}

// Проверка достижений
function checkAchievements() {
    if (heartCount === 10) {
        showNotification('🎉 Первые 10 сердец! Ты можешь открыть секретное послание!');
    } else if (heartCount === 25) {
        showNotification('🏆 25 сердец! Твоя любовь растёт!');
    } else if (heartCount === 50) {
        showNotification('👑 50 сердец! Цель достигнута! Ты самая любимая!');
    } else if (heartCount === 100) {
        showNotification('💫 100 СЕРДЕЦ! Ты побила все рекорды любви!');
    }
}

// Показать уведомление
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 30px;
        right: 30px;
        background: linear-gradient(135deg, #ff2a8d, #d42aff);
        color: white;
        padding: 20px 30px;
        border-radius: 15px;
        font-family: 'Orbitron', sans-serif;
        font-weight: 600;
        font-size: 1.2rem;
        letter-spacing: 1px;
        z-index: 10000;
        animation: notificationSlide 0.5s ease, notificationFade 0.5s ease 2.5s forwards;
        box-shadow: 0 10px 30px rgba(255, 42, 141, 0.4);
        backdrop-filter: blur(10px);
        border: 2px solid rgba(255, 255, 255, 0.2);
    `;

    const style = document.createElement('style');
    style.textContent = `
        @keyframes notificationSlide {
            from {
                transform: translateX(100%) translateY(-20px);
                opacity: 0;
            }
            to {
                transform: translateX(0) translateY(0);
                opacity: 1;
            }
        }
        @keyframes notificationFade {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
        style.remove();
    }, 3000);
}

// Показать секретное послание
function showSecret() {
    if (heartCount >= 10) {
        const modal = document.getElementById('secretModal');
        const messageElement = document.getElementById('secretMessage');

        const randomMessage = secretMessages[Math.floor(Math.random() * secretMessages.length)];
        const fullMessage = `💝 СЕКРЕТНОЕ ПОСЛАНИЕ ДЛЯ СОНЕЧКИ 💝\n\n${randomMessage}\n\nС любовью,\nТвой [Твоё имя]\n\n💖 P.S. Это послание открылось, потому что ты собрала ${heartCount} сердец! 💖`;

        messageElement.textContent = fullMessage;

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';

        createSecretParticles();
    } else {
        showNotification(`🔐 Нужно собрать 10 сердец! Сейчас у тебя: ${heartCount}`);
    }
}

// Закрыть секретное послание
function closeSecret() {
    const modal = document.getElementById('secretModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Создание частиц для секретного окна
function createSecretParticles() {
    const modal = document.getElementById('secretModal');
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.innerHTML = '❤️';
            particle.style.cssText = `
                position: absolute;
                font-size: ${Math.random() * 30 + 20}px;
                color: #ff2a8d;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: secretParticle ${Math.random() * 2 + 1}s ease-out forwards;
                opacity: 0;
                filter: drop-shadow(0 0 10px #ff2a8d);
            `;

            modal.appendChild(particle);

            setTimeout(() => {
                particle.remove();
            }, 2000);
        }, i * 100);
    }

    const style = document.createElement('style');
    style.textContent = `
        @keyframes secretParticle {
            0% {
                transform: scale(0) rotate(0deg);
                opacity: 0;
            }
            50% {
                transform: scale(1) rotate(180deg);
                opacity: 1;
            }
            100% {
                transform: scale(0) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    setTimeout(() => style.remove(), 3000);
}

// Сброс сердец
function resetHearts() {
    if (confirm('Точно хочешь начать сначала? Все сердечки пропадут, но наша любовь останется вечной! 💖')) {
        heartCount = 0;
        updateHeartCounter();
        localStorage.setItem('valentineHearts', 0);
        showNotification('❤️ Начинаем новую историю любви!');
    }
}

// Эффекты при клике в любом месте
document.addEventListener('click', function(e) {
    if (!e.target.closest('.glow-button') && !e.target.closest('.close-secret')) {
        createClickEffect(e.clientX, e.clientY);
    }
});

// Эффект при клике
function createClickEffect(x, y) {
    const effects = ['💖', '💕', '❤️'];
    const effect = effects[Math.floor(Math.random() * effects.length)];

    const clickEffect = document.createElement('div');
    clickEffect.innerHTML = effect;
    clickEffect.style.cssText = `
        position: fixed;
        font-size: 2rem;
        left: ${x}px;
        top: ${y}px;
        z-index: 10000;
        pointer-events: none;
        animation: clickEffect 1s ease-out forwards;
        transform: translate(-50%, -50%);
        filter: drop-shadow(0 0 5px #ff2a8d);
    `;

    const style = document.createElement('style');
    style.textContent = `
        @keyframes clickEffect {
            0% {
                transform: translate(-50%, -50%) scale(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translate(-50%, -50%) scale(2) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(clickEffect);

    setTimeout(() => {
        clickEffect.remove();
        style.remove();
    }, 1000);
}