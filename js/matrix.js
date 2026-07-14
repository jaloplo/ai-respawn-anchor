/**
 * Matrix Terminal Portfolio - Interactive JS
 * Features:
 * - Typewriter effect for hero console
 * - Tab navigation for terminal windows
 * - Canvas-based digital rain background
 * - Animated progress bars on skill section reveal
 * - Subtle terminal interactions
 * - Enhanced readability / high-contrast mode toggle (via '/' key)
 */

document.addEventListener('DOMContentLoaded', () => {
    initTypewriter();
    initTabNavigation();
    initMatrixRain();
    initProgressBarAnimation();
    initTerminalInteractions();
    initReadabilityToggle();
});

/**
 * Typewriter effect for the Console Header
 */
function initTypewriter() {
    const typewriterEl = document.getElementById('typewriter');
    if (!typewriterEl) return;

    const lines = [
        "Initializing connection to J_LOPEZ_NODE...",
        "Connection secure.",
        "Loading profile matrix...",
        "Decrypting CV payload..."
    ];

    let lineIndex = 0;
    let charIndex = 0;
    let currentText = '';

    function type() {
        if (lineIndex < lines.length) {
            if (charIndex < lines[lineIndex].length) {
                currentText += lines[lineIndex].charAt(charIndex);
                typewriterEl.innerHTML = currentText + '<span class="cursor">_</span>';
                charIndex++;
                setTimeout(type, 45);
            } else {
                // Move to next line
                currentText += '<br>';
                typewriterEl.innerHTML = currentText;
                charIndex = 0;
                lineIndex++;
                setTimeout(type, 380);
            }
        } else {
            // Finished typing - remove cursor after delay
            setTimeout(() => {
                const cursor = typewriterEl.querySelector('.cursor');
                if (cursor) cursor.remove();
            }, 1200);
        }
    }

    // Start typing after a short delay
    setTimeout(type, 600);
}

/**
 * Tab navigation between terminal windows
 */
function initTabNavigation() {
    const tabs = document.querySelectorAll('.tab-btn');
    const sections = document.querySelectorAll('.terminal-window');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetId = tab.getAttribute('data-target');

            // Deactivate all tabs and sections
            tabs.forEach(t => t.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));

            // Activate clicked tab
            tab.classList.add('active');

            // Activate corresponding section
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');

                // Trigger progress bar animation if skills tab
                if (targetId === 'skills') {
                    animateProgressBars();
                }
            }
        });
    });

    // Keyboard support for tabs (use ']' key to avoid conflict with readability toggle on '/')
    document.addEventListener('keydown', (e) => {
        if (e.key === ']' && document.activeElement.tagName === 'BODY') {
            e.preventDefault();
            const activeTab = document.querySelector('.tab-btn.active');
            const nextTab = activeTab.nextElementSibling || tabs[0];
            nextTab.click();
        }
    });
}

/**
 * Matrix Digital Rain Canvas Animation
 */
function initMatrixRain() {
    const canvas = document.getElementById('matrix-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    // Set canvas to full screen
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Matrix characters (katakana + numbers + symbols)
    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789$#@%&*+-=<>?';
    const charArray = chars.split('');

    const fontSize = 14;
    let columns = Math.floor(canvas.width / fontSize);
    let drops = [];

    // Initialize drops
    function initDrops() {
        drops = [];
        for (let i = 0; i < columns; i++) {
            drops[i] = Math.random() * -canvas.height;
        }
    }
    initDrops();

    // Draw function
    function draw() {
        // Semi-transparent black to create trail effect
        ctx.fillStyle = 'rgba(10, 10, 10, 0.08)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#00ff41';
        ctx.font = `${fontSize}px 'Courier New', monospace`;

        for (let i = 0; i < drops.length; i++) {
            // Random character
            const text = charArray[Math.floor(Math.random() * charArray.length)];
            
            // Draw character
            ctx.fillText(text, i * fontSize, drops[i]);

            // Reset drop when it reaches bottom or randomly
            if (drops[i] > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }

            // Move drop down
            drops[i] += fontSize * 0.85;
        }
    }

    // Animation loop
    let animationFrame;
    function animate() {
        draw();
        animationFrame = requestAnimationFrame(animate);
    }

    // Start animation
    animate();

    // Pause on hover over main content (subtle interaction)
    const container = document.querySelector('.container');
    if (container) {
        container.addEventListener('mouseenter', () => {
            // Slow down rain slightly
            canvas.style.opacity = '0.08';
        });
        container.addEventListener('mouseleave', () => {
            canvas.style.opacity = '0.15';
        });
    }

    // Re-init drops on resize
    window.addEventListener('resize', () => {
        columns = Math.floor(canvas.width / fontSize);
        initDrops();
    });
}

/**
 * Animate progress bars when skills section is visible
 */
function initProgressBarAnimation() {
    // Initial state: bars start at 0 width
    const progressBars = document.querySelectorAll('#skills .progress-bar');
    progressBars.forEach(bar => {
        bar.style.width = '0%';
    });

    // Observe when skills section becomes active
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === 'class' && skillsSection.classList.contains('active')) {
                    setTimeout(() => {
                        animateProgressBars();
                    }, 180);
                }
            });
        });
        observer.observe(skillsSection, { attributes: true });
    }
}

function animateProgressBars() {
    const progressBars = document.querySelectorAll('#skills .progress-bar');
    
    progressBars.forEach((bar, index) => {
        const targetWidth = bar.style.width || bar.getAttribute('style')?.match(/width:\s*(\d+)%/)?.[1] + '%' || '70%';
        
        // Reset first
        bar.style.transition = 'none';
        bar.style.width = '0%';
        
        // Force reflow
        void bar.offsetWidth;
        
        // Animate
        setTimeout(() => {
            bar.style.transition = `width 1.1s cubic-bezier(0.23, 1.0, 0.32, 1) ${index * 80}ms`;
            bar.style.width = targetWidth;
        }, 50);
    });
}

/**
 * Enhanced readability / high-contrast mode toggle
 * Toggles .high-contrast on body for improved line-height, contrast, and grid visibility
 * while preserving the green phosphor palette.
 */
function initReadabilityToggle() {
    const body = document.body;

    // Keyboard shortcut: '/' toggles enhanced readability mode
    document.addEventListener('keydown', (e) => {
        if (e.key === '/' && document.activeElement.tagName === 'BODY') {
            e.preventDefault();
            toggleHighContrastMode();
        }
    });

    // Optional: expose toggle via console / API
    console.log('%c[MATRIX] Press "/" to toggle enhanced readability / high-contrast mode.', 'color:#00cc33; font-size:9px');
}

function toggleHighContrastMode() {
    const body = document.body;
    const isEnabled = body.classList.toggle('high-contrast');

    // Optional visual feedback: brief flash on status dots
    document.querySelectorAll('.status-dot').forEach(dot => {
        const originalShadow = dot.style.boxShadow || '0 0 6px #00ff41';
        dot.style.boxShadow = isEnabled 
            ? '0 0 18px #00ff9f, 0 0 32px rgba(0, 255, 159, 0.6)' 
            : originalShadow;
        
        setTimeout(() => {
            if (!body.classList.contains('high-contrast')) {
                dot.style.boxShadow = '0 0 6px #00ff41';
            }
        }, 650);
    });

    // Log state for debugging
    console.log(`%c[MATRIX] Enhanced readability mode: ${isEnabled ? 'ON' : 'OFF'}`, 'color:#00cc33; font-size:9px');
}

/**
 * Additional terminal interactions
 */
function initTerminalInteractions() {
    // Click to "scan" on terminal windows
    const windows = document.querySelectorAll('.terminal-window');
    
    windows.forEach(window => {
        window.addEventListener('click', (e) => {
            // Don't trigger on links
            if (e.target.tagName === 'A') return;

            // Create scanline flash effect
            const flash = document.createElement('div');
            flash.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: linear-gradient(
                    to bottom,
                    transparent 30%,
                    rgba(0, 255, 65, 0.15) 50%,
                    transparent 70%
                );
                pointer-events: none;
                z-index: 10;
                animation: scanFlash 420ms ease-out forwards;
            `;
            
            window.style.position = 'relative';
            window.appendChild(flash);

            setTimeout(() => {
                flash.remove();
            }, 450);
        });
    });

    // Add scan flash keyframes dynamically
    if (!document.getElementById('matrix-dynamic-styles')) {
        const style = document.createElement('style');
        style.id = 'matrix-dynamic-styles';
        style.textContent = `
            @keyframes scanFlash {
                0% { transform: translateY(-100%); opacity: 0.6; }
                100% { transform: translateY(100%); opacity: 0; }
            }
            
            .terminal-window {
                transition: box-shadow 0.2s ease;
            }
            
            .terminal-window:hover {
                box-shadow: 0 0 12px #00ff41, 0 0 22px rgba(0, 255, 65, 0.3);
            }
        `;
        document.head.appendChild(style);
    }

    // Easter egg: Konami code or typing "matrix" in console
    let konamiCode = '';
    const konamiSequence = 'arrowuparrowuparrowuparrowarrowleftarrowarrowrightarrowarrowleftarrowarrowrightarrowba';
    
    document.addEventListener('keydown', (e) => {
        konamiCode += e.key.toLowerCase();
        
        if (konamiCode.length > 30) {
            konamiCode = konamiCode.slice(-30);
        }
        
        if (konamiCode.includes('matrix') || konamiCode.includes(konamiSequence)) {
            triggerMatrixGlitch();
            konamiCode = '';
        }
    });

    // Status indicator click effect
    const statusIndicator = document.querySelector('.status-indicator');
    if (statusIndicator) {
        statusIndicator.addEventListener('click', () => {
            statusIndicator.style.transition = 'all 0.1s';
            statusIndicator.style.transform = 'scale(0.95)';
            
            setTimeout(() => {
                statusIndicator.style.transform = 'scale(1)';
            }, 120);
            
            // Flash all status dots
            document.querySelectorAll('.status-dot').forEach(dot => {
                dot.style.boxShadow = '0 0 20px #00ff41';
                setTimeout(() => {
                    dot.style.boxShadow = '0 0 6px #00ff41';
                }, 600);
            });
        });
    }

    console.log('%c[MATRIX] Terminal initialized. Type "matrix" or use Konami code for glitch mode. Press "/" for readability mode.', 'color:#00cc33; font-size:9px');
}

/**
 * Easter egg: Matrix glitch effect
 */
function triggerMatrixGlitch() {
    const body = document.body;
    body.style.transition = 'filter 80ms';
    body.style.filter = 'hue-rotate(90deg) saturate(1.6)';

    // Random character flashes
    const allText = document.querySelectorAll('h1, h3, .role, .skill-name');
    allText.forEach(el => {
        const original = el.textContent;
        el.style.transition = 'none';
        
        const glitchInterval = setInterval(() => {
            if (Math.random() > 0.6) {
                el.textContent = original.split('').sort(() => Math.random() - 0.5).join('');
            }
        }, 60);

        setTimeout(() => {
            clearInterval(glitchInterval);
            el.textContent = original;
            el.style.transition = '';
        }, 620);
    });

    setTimeout(() => {
        body.style.filter = 'none';
        body.style.transition = '';
    }, 850);

    // Brief rain speed boost
    const canvas = document.getElementById('matrix-canvas');
    if (canvas) {
        canvas.style.transition = 'opacity 200ms';
        canvas.style.opacity = '0.35';
        
        setTimeout(() => {
            canvas.style.opacity = '0.15';
        }, 900);
    }
}

// Expose a small API for debugging / future extensions
window.MATRIX_TERMINAL = {
    triggerGlitch: () => triggerMatrixGlitch(),
    switchTab: (tabName) => {
        const tab = document.querySelector(`[data-target="${tabName}"]`);
        if (tab) tab.click();
    },
    toggleReadability: () => {
        const body = document.body;
        body.classList.toggle('high-contrast');
        console.log('%c[MATRIX] Readability toggled via API.', 'color:#00cc33; font-size:9px');
    }
};
