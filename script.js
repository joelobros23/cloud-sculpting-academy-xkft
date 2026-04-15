document.addEventListener('DOMContentLoaded', () => {
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.querySelectorAll('.nav-link');
    const enrollForm = document.getElementById('enrollment-form');
    const canvas = document.getElementById('weather-canvas');
    const ctx = canvas ? canvas.getContext('2d') : null;

    // Mobile Menu Logic
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('open');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('open');
        });
    });

    // Cloud Calligraphy - Interactive Canvas Background
    let particles = [];
    const particleCount = 40;

    if (ctx) {
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        class WeatherParticle {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 60 + 20;
                this.speedX = Math.random() * 0.5 - 0.25;
                this.speedY = Math.random() * 0.5 - 0.25;
                this.opacity = Math.random() * 0.3;
            }

            update(mouseX, mouseY) {
                this.x += this.speedX;
                this.y += this.speedY;

                // Subtle attraction to mouse
                if (mouseX && mouseY) {
                    let dx = mouseX - this.x;
                    let dy = mouseY - this.y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < 200) {
                        this.x += dx * 0.01;
                        this.y += dy * 0.01;
                    }
                }

                if (this.x < -100 || this.x > canvas.width + 100 || this.y < -100 || this.y > canvas.height + 100) {
                    this.reset();
                }
            }

            draw() {
                ctx.beginPath();
                let gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
                gradient.addColorStop(0, `rgba(255, 255, 255, ${this.opacity})`);
                gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
                ctx.fillStyle = gradient;
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new WeatherParticle());
        }

        let mouse = { x: null, y: null };
        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update(mouse.x, mouse.y);
                p.draw();
            });
            requestAnimationFrame(animate);
        };
        animate();
    }

    // Scroll Reveal Logic
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        for (let i = 0; i < revealElements.length; i++) {
            let windowHeight = window.innerHeight;
            let elementTop = revealElements[i].getBoundingClientRect().top;
            let elementVisible = 150;
            if (elementTop < windowHeight - elementVisible) {
                revealElements[i].classList.add('active');
            }
        }
    };
    window.addEventListener('scroll', revealOnScroll);

    // Enrollment Form Submission
    if (enrollForm) {
        enrollForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = enrollForm.querySelector('button');
            const originalText = submitBtn.innerText;
            
            submitBtn.innerText = 'Channelling Winds...';
            submitBtn.disabled = true;

            const formData = new FormData(enrollForm);
            const name = formData.get('name');

            // Simulate cloud-based transmission delay
            setTimeout(() => {
                enrollForm.innerHTML = `
                    <div class="success-message" style="text-align: center; padding: 2rem; animation: fadeIn 1s ease forwards;">
                        <h3 style="color: var(--accent-color); font-size: 1.5rem; margin-bottom: 1rem;">The Skies Have Heard You, ${name}!</h3>
                        <p>Your application has been vaporized into the upper atmosphere. Our Masters will review your frequency and reach out via lightning-bolt (or email) soon.</p>
                    </div>
                `;
            }, 2000);
        });
    }

    // Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Dynamic Greeting based on time/weather simulation
    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle) {
        const hours = new Date().getHours();
        let greeting = 'Sculpt the Sky';
        if (hours < 12) greeting = 'Morning Mist Mastery';
        else if (hours < 18) greeting = 'Afternoon Nimbus Arts';
        else greeting = 'Twilight Storm Shaping';
        
        console.log(`Current Atmosphere: ${greeting}`);
    }
});