class RomanticJourney {
    constructor() {
        this.currentSection = 0;
        this.sections = document.querySelectorAll('.section');
        this.audio = document.getElementById('romantic-audio');
        this.isPlaying = false;
        this.currentSlide = 0;
        this.totalSlides = 4;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupScrollObserver();
        this.showFirstSection();
    }

    setupEventListeners() {
        // Botão de iniciar
        document.getElementById('start-btn').addEventListener('click', () => {
            this.startJourney();
        });

        // Player de música
        document.getElementById('play-btn').addEventListener('click', () => {
            this.toggleMusic();
        });

        // Galeria
        document.querySelector('.click-me-gif').addEventListener('click', () => {
            this.openGallery();
        });

        document.querySelector('.close-gallery').addEventListener('click', () => {
            this.closeGallery();
        });

        // Pokébola
        document.getElementById('pokeball').addEventListener('click', () => {
            this.openPokeball();
        });

        // Indicadores da galeria
        document.querySelectorAll('.indicator').forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                this.goToSlide(index);
            });
        });

        // Touch events para galeria
        this.setupTouchEvents();

        // Audio events
        if (this.audio) {
            this.audio.addEventListener('timeupdate', () => {
                this.updateProgress();
            });

            this.audio.addEventListener('ended', () => {
                this.isPlaying = false;
                this.updatePlayButton();
            });
        }

        // Scroll suave entre seções
        this.setupSmoothScroll();
    }

    setupScrollObserver() {
        const options = {
            threshold: 0.3,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Ações especiais para cada seção
                    if (entry.target.id === 'romantic-text') {
                        this.startTypingEffect();
                    }
                }
            });
        }, options);

        this.sections.forEach(section => {
            if (!section.classList.contains('hidden')) {
                observer.observe(section);
            }
        });
    }

    showFirstSection() {
        // Mostra apenas a primeira seção inicialmente
        this.sections[0].classList.add('visible');
    }

    startJourney() {
        // Scroll suave para a próxima seção
        const nextSection = document.getElementById('romantic-text');
        nextSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }

    startTypingEffect() {
    const text = `Amor da minha vida,
venho declarar minhas sinceras palavras para você.
Desde o início, nunca pensei que encontraria alguém que pudesse refletir o que eu sinto.

Sempre fui mal compreendido, nunca fui ruim, mas fui taxado como um,
mas você foi diferente. Me mostrou o que é amor de verdade,
não dando atenção para os outros, e me mostrando seus sentimentos do mesmo jeito.

Sou imensamente grato, inclusive essa foi uma das coisas que me fizeram me apaixonar por você.
Sua persistência é realmente admirável.

Sei que você tem problemas e dificuldades em várias coisas,
mas prometo nunca desistir de você, assim como você nunca desistiu de mim.

Obrigado por ser minha namorada, minha querida rosa,
da qual sou completamente viciado.

Meu esforço diário é constante, é só um jeito bobo de compensar todo o seu amor por mim.
Você não vê, mas eu vejo.

Seu amor superou tudo e todos,
e eu fico completamente bobo por você de verdade.

Nunca senti algo tão puro e exótico vindo de alguém,
até você entrar na minha vida e virá-la de ponta cabeça.

Você é tudo que já desejei em alguém, ou melhor:
sempre desejei ter você.

Porque é você que me completou,
e quando eu falo sobre “amor”, você é a primeira que diz “eu te amo”.

Sou muito grato e feliz por tudo,
pois você me deu isso.

Agora, faço o meu máximo para ser o seu.

Eu te amo, minha vida.
Desculpa se o texto ficou meio ruim, kk.
Você é tudo para mim! Eu te amo mil milhões.

RAWWWR!!`;
    const element = document.getElementById('romantic-message');

    // Previne múltiplas execuções
    if (element.innerHTML !== '' && !element.dataset.typed) {
        return;
    }

    // Insere o texto com quebras de linha
    element.innerHTML = text.replace(/\n/g, '<br>');
    element.dataset.typed = 'true';

    // Remove animação de brilho caso tenha
    element.style.animation = '';
}


    toggleMusic() {
        if (this.isPlaying) {
            this.audio.pause();
        } else {
            // Como não temos um arquivo de música real, vamos simular
            this.simulateMusic();
        }
        this.isPlaying = !this.isPlaying;
        this.updatePlayButton();
    }

    simulateMusic() {
        // Simula o progresso da música
        let progress = 0;
        const duration = 120; // 2 minutos simulados
        
        const interval = setInterval(() => {
            if (!this.isPlaying) {
                clearInterval(interval);
                return;
            }
            
            progress += 1;
            const progressBar = document.querySelector('.progress-fill');
            progressBar.style.width = `${(progress / duration) * 100}%`;
            
            if (progress >= duration) {
                clearInterval(interval);
                this.isPlaying = false;
                this.updatePlayButton();
                // Scroll automático para a próxima seção
                setTimeout(() => {
                    document.getElementById('gallery-section').scrollIntoView({ 
                        behavior: 'smooth',
                       
                    });
                }, 1000);
            }
        }, 1000);
    }

    updatePlayButton() {
        const playBtn = document.getElementById('play-btn');
        const svg = playBtn.querySelector('svg');
        
        if (this.isPlaying) {
            svg.innerHTML = '<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>'; // Pause icon
            playBtn.style.animation = 'pulse 1s ease-in-out infinite';
        } else {
            svg.innerHTML = '<path d="M8 5v14l11-7z"/>'; // Play icon
            playBtn.style.animation = 'none';
        }
    }

    updateProgress() {
        if (this.audio && this.audio.duration) {
            const progress = (this.audio.currentTime / this.audio.duration) * 100;
            document.querySelector('.progress-fill').style.width = `${progress}%`;
        }
    }

 openGallery() {
    document.getElementById('gallery-modal').classList.add('active');
    // Removido o bloqueio de scroll:
    // document.body.style.overflow = 'hidden';
}
   closeGallery() {
    document.getElementById('gallery-modal').classList.remove('active');
    // Removido o desbloqueio de scroll:
    // document.body.style.overflow = 'auto';
    
    setTimeout(() => {
        document.getElementById('pokeball-section').scrollIntoView({ 
            behavior: 'smooth',
        });
    }, 500);
}

    goToSlide(index) {
        this.currentSlide = index;
        const carousel = document.getElementById('carousel');
        carousel.style.transform = `translateX(-${index * 100}%)`;
        
        // Atualiza indicadores
        document.querySelectorAll('.indicator').forEach((indicator, i) => {
            indicator.classList.toggle('active', i === index);
        });
    }

    setupTouchEvents() {
        const carousel = document.getElementById('carousel');
        let startX = 0;
        let currentX = 0;
        let isDragging = false;

        // Touch events
        carousel.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isDragging = true;
            carousel.style.transition = 'none';
        });

        carousel.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            e.preventDefault();
            currentX = e.touches[0].clientX;
            const diffX = currentX - startX;
            
            carousel.style.transform = `translateX(calc(-${this.currentSlide * 100}% + ${diffX}px))`;
        });

        carousel.addEventListener('touchend', () => {
            if (!isDragging) return;
            isDragging = false;
            carousel.style.transition = 'transform 0.5s ease';
            
            const diffX = currentX - startX;
            const threshold = 80;

            if (diffX > threshold && this.currentSlide > 0) {
                this.goToSlide(this.currentSlide - 1);
            } else if (diffX < -threshold && this.currentSlide < this.totalSlides - 1) {
                this.goToSlide(this.currentSlide + 1);
            } else {
                this.goToSlide(this.currentSlide);
            }
        });

        // Mouse events para desktop
        carousel.addEventListener('mousedown', (e) => {
            startX = e.clientX;
            isDragging = true;
            carousel.style.cursor = 'grabbing';
            carousel.style.transition = 'none';
            e.preventDefault();
        });

        carousel.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            currentX = e.clientX;
            const diffX = currentX - startX;
            carousel.style.transform = `translateX(calc(-${this.currentSlide * 100}% + ${diffX}px))`;
        });

        carousel.addEventListener('mouseup', () => {
            if (!isDragging) return;
            isDragging = false;
            carousel.style.cursor = 'grab';
            carousel.style.transition = 'transform 0.5s ease';
            
            const diffX = currentX - startX;
            const threshold = 80;

            if (diffX > threshold && this.currentSlide > 0) {
                this.goToSlide(this.currentSlide - 1);
            } else if (diffX < -threshold && this.currentSlide < this.totalSlides - 1) {
                this.goToSlide(this.currentSlide + 1);
            } else {
                this.goToSlide(this.currentSlide);
            }
        });

        carousel.addEventListener('mouseleave', () => {
            if (isDragging) {
                isDragging = false;
                carousel.style.cursor = 'grab';
                carousel.style.transition = 'transform 0.5s ease';
                this.goToSlide(this.currentSlide);
            }
        });

        // Previne o drag padrão das imagens
        carousel.addEventListener('dragstart', (e) => {
            e.preventDefault();
        });
    }

    setupSmoothScroll() {
        // Auto-scroll após certas ações
        let isScrolling = false;
        
        window.addEventListener('scroll', () => {
            if (isScrolling) return;
            
            // Detecta quando chegou no final de uma seção
            const sections = document.querySelectorAll('.section:not(.hidden)');
            sections.forEach((section, index) => {
                const rect = section.getBoundingClientRect();
                if (rect.top <= 100 && rect.bottom >= window.innerHeight - 100) {
                    // Seção está visível
                    if (section.id === 'music-section' && this.isPlaying) {
                        // Se a música está tocando, não faz scroll automático
                        return;
                    }
                }
            });
        });
    }

    openPokeball() {
        const pokeball = document.getElementById('pokeball');
        const finalSurprise = document.getElementById('final-surprise');
        
        // Animação da pokébola abrindo
        pokeball.style.animation = 'none';
        pokeball.style.transform = 'scale(1.3) rotate(360deg)';
        
        // Som da pokébola
        this.playPokeballSound();
        
        // Efeito de explosão
        this.createExplosionEffect(pokeball);
        
        setTimeout(() => {
            pokeball.style.transform = 'scale(0)';
            setTimeout(() => {
                finalSurprise.classList.add('active');
                document.body.style.overflow = 'hidden';
                this.startHeartAnimation();
            }, 300);
        }, 800);
    }

    createExplosionEffect(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Cria partículas de explosão
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: 8px;
                height: 8px;
                background: ${['#ff6b6b', '#ffd93d', '#6bcf7f', '#4dabf7'][Math.floor(Math.random() * 4)]};
                border-radius: 50%;
                left: ${centerX}px;
                top: ${centerY}px;
                pointer-events: none;
                z-index: 9999;
            `;
            
            document.body.appendChild(particle);
            
            const angle = (Math.PI * 2 * i) / 20;
            const velocity = 100 + Math.random() * 100;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;
            
            let x = 0, y = 0, opacity = 1;
            
            const animate = () => {
                x += vx * 0.02;
                y += vy * 0.02 + 2; // gravidade
                opacity -= 0.02;
                
                particle.style.transform = `translate(${x}px, ${y}px)`;
                particle.style.opacity = opacity;
                
                if (opacity > 0) {
                    requestAnimationFrame(animate);
                } else {
                    particle.remove();
                }
            };
            
            requestAnimationFrame(animate);
        }
    }

    playPokeballSound() {
        // Cria um som mais elaborado para a pokébola
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Som de abertura (crescente)
        const oscillator1 = audioContext.createOscillator();
        const gainNode1 = audioContext.createGain();
        
        oscillator1.connect(gainNode1);
        gainNode1.connect(audioContext.destination);
        
        oscillator1.frequency.setValueAtTime(400, audioContext.currentTime);
        oscillator1.frequency.exponentialRampToValueAtTime(800, audioContext.currentTime + 0.3);
        
        gainNode1.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode1.gain.exponentialRampToValueAtTime(0.3, audioContext.currentTime + 0.1);
        gainNode1.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        
        oscillator1.start(audioContext.currentTime);
        oscillator1.stop(audioContext.currentTime + 0.3);
        
        // Som de confirmação (mais agudo)
        setTimeout(() => {
            const oscillator2 = audioContext.createOscillator();
            const gainNode2 = audioContext.createGain();
            
            oscillator2.connect(gainNode2);
            gainNode2.connect(audioContext.destination);
            
            oscillator2.frequency.setValueAtTime(800, audioContext.currentTime);
            oscillator2.frequency.exponentialRampToValueAtTime(1200, audioContext.currentTime + 0.2);
            
            gainNode2.gain.setValueAtTime(0.2, audioContext.currentTime);
            gainNode2.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
            
            oscillator2.start(audioContext.currentTime);
            oscillator2.stop(audioContext.currentTime + 0.2);
        }, 300);
        
        // Som final (campaninha)
        setTimeout(() => {
            const oscillator3 = audioContext.createOscillator();
            const gainNode3 = audioContext.createGain();
            
            oscillator3.connect(gainNode3);
            gainNode3.connect(audioContext.destination);
            
            oscillator3.frequency.setValueAtTime(1000, audioContext.currentTime);
            
            gainNode3.gain.setValueAtTime(0.15, audioContext.currentTime);
            gainNode3.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            oscillator3.start(audioContext.currentTime);
            oscillator3.stop(audioContext.currentTime + 0.5);
        }, 600);
    }

    startHeartAnimation() {
        const hearts = document.querySelectorAll('.floating-hearts .heart');
        
        hearts.forEach((heart, index) => {
            setTimeout(() => {
                heart.style.animation = `floatUp 4s ease-in-out infinite`;
                heart.style.animationDelay = `${index * 0.3}s`;
            }, index * 200);
        });
        
        // Adiciona mais corações dinamicamente
        setTimeout(() => {
            this.createMoreHearts();
        }, 2000);
    }

    createMoreHearts() {
        const container = document.querySelector('.floating-hearts');
        const heartEmojis = ['❤️', '💕', '💖', '💝', '💗', '💓', '💘'];
        
        setInterval(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.fontSize = (1.5 + Math.random() * 1) + 'rem';
            heart.style.animationDuration = (3 + Math.random() * 2) + 's';
            heart.style.animationDelay = '0s';
            
            container.appendChild(heart);
            
            // Remove o coração após a animação
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.remove();
                }
            }, 5000);
        }, 800);
    }
}

// Inicializa a aplicação quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    new RomanticJourney();
});

// Adiciona efeitos extras
document.addEventListener('click', (e) => {
    // Efeito de ripple nos botões
    if (e.target.matches('button') || e.target.closest('button')) {
        createRippleEffect(e);
    }
});

function createRippleEffect(event) {
    const button = event.target.closest('button') || event.target;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.4);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
        z-index: 1;
    `;
    
    // Adiciona a animação do ripple no CSS se não existir
    if (!document.querySelector('#ripple-style')) {
        const style = document.createElement('style');
        style.id = 'ripple-style';
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(2);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Efeito parallax suave
document.addEventListener('mousemove', (e) => {
    const stars = document.querySelectorAll('.stars, .stars2, .stars3');
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    stars.forEach((star, index) => {
        const speed = (index + 1) * 0.3;
        const x = (mouseX - 0.5) * speed;
        const y = (mouseY - 0.5) * speed;
        
        star.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// Previne zoom no mobile em double tap
let lastTouchEnd = 0;
document.addEventListener('touchend', function (event) {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);