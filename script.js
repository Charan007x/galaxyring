// Navbar scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scroll for navigation links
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

// Intersection Observer for feature animations
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const featureObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.feature-block').forEach(block => {
    featureObserver.observe(block);
});

// Temperature chart (using canvas)
const tempCanvas = document.getElementById('tempCanvas');
if (tempCanvas) {
    const ctx = tempCanvas.getContext('2d');
    const width = tempCanvas.width = tempCanvas.offsetWidth * window.devicePixelRatio;
    const height = tempCanvas.height = 200 * window.devicePixelRatio;
    
    // Scale for retina displays
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    
    const canvasWidth = tempCanvas.offsetWidth;
    const canvasHeight = 200;
    
    // Generate temperature data
    const dataPoints = 30;
    const temps = [];
    for (let i = 0; i < dataPoints; i++) {
        temps.push(36.5 + Math.sin(i / 5) * 0.5 + Math.random() * 0.2);
    }
    
    // Draw chart
    function drawChart() {
        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        
        // Create gradient
        const gradient = ctx.createLinearGradient(0, 0, 0, canvasHeight);
        gradient.addColorStop(0, 'rgba(14, 165, 233, 0.4)');
        gradient.addColorStop(1, 'rgba(14, 165, 233, 0.05)');
        
        // Draw line and area
        ctx.beginPath();
        const xStep = canvasWidth / (dataPoints - 1);
        const yMin = Math.min(...temps);
        const yMax = Math.max(...temps);
        const yRange = yMax - yMin;
        
        temps.forEach((temp, i) => {
            const x = i * xStep;
            const y = canvasHeight - ((temp - yMin) / yRange) * (canvasHeight - 40) - 20;
            
            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });
        
        // Complete the area
        ctx.lineTo(canvasWidth, canvasHeight);
        ctx.lineTo(0, canvasHeight);
        ctx.closePath();
        
        ctx.fillStyle = gradient;
        ctx.fill();
        
        // Draw line
        ctx.beginPath();
        temps.forEach((temp, i) => {
            const x = i * xStep;
            const y = canvasHeight - ((temp - yMin) / yRange) * (canvasHeight - 40) - 20;
            
            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });
        
        ctx.strokeStyle = '#0ea5e9';
        ctx.lineWidth = 2;
        ctx.stroke();
    }
    
    drawChart();
    
    // Animate on scroll
    const tempObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                drawChart();
            }
        });
    }, { threshold: 0.5 });
    
    tempObserver.observe(tempCanvas);
}

// Recovery score animation
const progressFill = document.querySelector('.progress-fill');
if (progressFill) {
    const scoreObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add SVG gradient definition
                const svg = document.querySelector('.circular-progress');
                const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
                const linearGradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
                linearGradient.setAttribute('id', 'gradient');
                linearGradient.setAttribute('x1', '0%');
                linearGradient.setAttribute('y1', '0%');
                linearGradient.setAttribute('x2', '100%');
                linearGradient.setAttribute('y2', '100%');
                
                const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
                stop1.setAttribute('offset', '0%');
                stop1.setAttribute('stop-color', '#0ea5e9');
                
                const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
                stop2.setAttribute('offset', '100%');
                stop2.setAttribute('stop-color', '#06b6d4');
                
                linearGradient.appendChild(stop1);
                linearGradient.appendChild(stop2);
                defs.appendChild(linearGradient);
                svg.insertBefore(defs, svg.firstChild);
                
                // Animate score
                const scoreText = document.querySelector('.score-text');
                let currentScore = 0;
                const targetScore = 85;
                const duration = 2000;
                const increment = targetScore / (duration / 16);
                
                const animateScore = () => {
                    currentScore += increment;
                    if (currentScore >= targetScore) {
                        scoreText.textContent = targetScore;
                    } else {
                        scoreText.textContent = Math.floor(currentScore);
                        requestAnimationFrame(animateScore);
                    }
                };
                
                animateScore();
            }
        });
    }, { threshold: 0.5 });
    
    scoreObserver.observe(document.querySelector('.readiness-score'));
}

// Waitlist form submission
const waitlistForm = document.getElementById('waitlistForm');
const successMessage = document.getElementById('successMessage');

waitlistForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    
    // Simulate form submission
    console.log('Email submitted:', email);
    
    // Hide form and show success message
    waitlistForm.style.display = 'none';
    successMessage.classList.add('show');
    
    // Optional: Send to backend
    // fetch('/api/waitlist', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ email })
    // });
});

// Mobile menu toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
}

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-content, .aurora-effect');
    
    parallaxElements.forEach(element => {
        const speed = element.classList.contains('aurora-effect') ? 0.3 : 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Finish swatch interaction
document.querySelectorAll('.swatch').forEach(swatch => {
    swatch.addEventListener('click', function() {
        // Remove active class from all swatches
        document.querySelectorAll('.swatch').forEach(s => s.style.transform = '');
        
        // Add active state to clicked swatch
        this.style.transform = 'scale(1.3)';
        
        // Optional: Update product image or details based on selected finish
        console.log('Selected finish:', this.classList[1]);
    });
});

// Add loading animation for images
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('load', function() {
        this.style.opacity = '1';
    });
});

// Performance optimization: Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Add cursor glow effect
const createCursorGlow = () => {
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    glow.style.cssText = `
        position: fixed;
        width: 200px;
        height: 200px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(14, 165, 233, 0.15) 0%, transparent 70%);
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.2s ease;
    `;
    document.body.appendChild(glow);
    
    document.addEventListener('mousemove', (e) => {
        glow.style.left = `${e.clientX - 100}px`;
        glow.style.top = `${e.clientY - 100}px`;
    });
};

// Uncomment to enable cursor glow effect
// createCursorGlow();

console.log('Smart Ring website loaded successfully!');
