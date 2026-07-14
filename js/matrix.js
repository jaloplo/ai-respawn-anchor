/**
 * CYBERPUNK MATRIX TERMINAL - Interactive JS
 * Dual Theme System:
 * - theme-matrix: Classic The Matrix (green phosphor, pure terminal)
 * - theme-cyberpunk: Cyberpunk 2077 tones + Matrix base (neon pink/cyan, HUD, fragmented layout)
 * 
 * Features:
 * - HUD button to switch styles (The Matrix <-> Cyberpunk)
 * - Theme-aware canvas rain colors
 * - Typewriter with glitchy init
 * - Tab navigation
 * - Animated progress bars
 * - Click-to-scan + holographic interactions
 * - Enhanced readability toggle (/)
 * - Multiple easter eggs
 */

document.addEventListener('DOMContentLoaded', () => {
    initTypewriter();
    initTabNavigation();
    initMatrixRain();
    initProgressBarAnimation();
    initTerminalInteractions();
    initReadabilityToggle();
    initCyberpunkFlicker();
    initStyleSwitcher();
});

/**
 * NEW: Style Switcher - HUD button to toggle between Matrix and Cyberpunk
 */
function initStyleSwitcher() {
    const toggleBtn = document.getElementById('style-toggle');
    const body = document.body;
    
    if (!toggleBtn) return;

    // Ensure initial label matches current theme
    updateToggleLabel(toggleBtn, body);

    toggleBtn.addEventListener('click', () => {
        const isCyberpunk = body.classList.contains('theme-cyberpunk');
        
        if (isCyberpunk) {
            // Switch to Matrix
            body.classList.remove('theme-cyberpunk');
            body.classList.add('theme-matrix');
        } else {
            // Switch to Cyberpunk
            body.classList.remove('theme-matrix');
            body.classList.add('theme-cyberpunk');
        }

        updateToggleLabel(toggleBtn, body);

        // Visual feedback: trigger a nice glitch + rain boost on switch
        triggerMatrixGlitch(false);
        
        // Boost rain briefly to show theme change
        const canvas = document.getElementById('matrix-canvas');
        if (canvas) {
            canvas.style.transition = 'opacity 80ms';
            canvas.style.opacity = '0.38';
            setTimeout(() => {
                if (canvas) canvas.style.opacity = '0.18';
            }, 650);
        }

        // Re-apply some theme-specific styles if needed
        console.log(`%c[CYBERDECK] Switched to ${body.classList.contains('theme-cyberpunk') ? 'CYBERPUNK' : 'MATRIX'} style`, 'color:#00ff41; font-size:9px');
    });

    // Keyboard support: press 's' or 'S' to switch style (when not typing)
    document.addEventListener('keydown', (e) => {
        if ((e.key.toLowerCase() === 's') && document.activeElement.tagName === 'BODY') {
            e.preventDefault();
            toggleBtn.click();
        }
    });

    console.log('%c[CYBERDECK] Style switcher ready. Click HUD button or press "S" to toggle Matrix ↔ Cyberpunk.', 'color:#00ff41; font-size:9px');
}

function updateToggleLabel(btn, body) {
    const label = btn.querySelector('.toggle-label') || btn;
    const isCyber = body.classList.contains('theme-cyberpunk');
    label.textContent = isCyber ? 'STYLE: CYBERPUNK' : 'STYLE: MATRIX';
}

/**
 * Typewriter effect for the Console Header - now with occasional glitch chars
 */
function initTypewriter() {
    const typewriterEl = document.getElementById('typewriter');
    if (!typewriterEl) return;

    const lines = [
        "Initializing connection to J_LOPEZ_NODE...",
        "Connection secure. PHOSPHOR LINK ESTABLISHED.",
        "Loading profile matrix...",
        "Decrypting CV payload... CYBERDECK ONLINE."
    ];

    let lineIndex = 0;
    let charIndex = 0;
    let currentText = '';

    function type() {
        if (lineIndex < lines.length) {
            if (charIndex < lines[lineIndex].length) {
                let char = lines[lineIndex].charAt(charIndex);
                
                // Occasional cyberpunk glitch char
                if (Math.random() < 0.035) {
                    const glitchChars = '░▒▓█▌▐◉◈◊';
                    char = glitchChars[Math.floor(Math.random() * glitchChars.length)];
                }
                
                currentText += char;
                typewriterEl.innerHTML = currentText + '<span class="cursor">_</span>';
                charIndex++;
                setTimeout(type, 38);
            } else {
                currentText += '<br>';
                typewriterEl.innerHTML = currentText;
                charIndex = 0;
                lineIndex++;
                setTimeout(type, 320);
            }
        } else {
            setTimeout(() => {
                const cursor = typewriterEl.querySelector('.cursor');
                if (cursor) cursor.remove();
            }, 1100);
        }
    }

    setTimeout(type, 520);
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

            tabs.forEach(t => t.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));

            tab.classList.add('active');

            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');

                if (targetId === 'skills') {
                    animateProgressBars();
                }
                
                // Theme-aware flash on tab switch
                const isCyber = document.body.classList.contains('theme-cyberpunk');
                targetSection.style.boxShadow = isCyber 
                    ? '0 0 25px #00ff41, 0 0 40px #ff00aa, 0 0 55px #00ffff' 
                    : '0 0 25px #00ff41, 0 0 40px #00ff41';
                setTimeout(() => {
                    if (targetSection.classList.contains('active')) {
                        targetSection.style.boxShadow = '';
                    }
                }, 380);
            }
        });
    });

    // Keyboard support - ']' for tabs (avoid conflict with /)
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
 * Matrix Digital Rain Canvas Animation - theme-aware colors
 */
function initMatrixRain() {
    const canvas = document.getElementById('matrix-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789$#@%&*+-=<>?◉◈▓░█';
    const charArray = chars.split('');

    const fontSize = 14;
    let columns = Math.floor(canvas.width / fontSize);
    let drops = [];

    function initDrops() {
        drops = [];
        for (let i = 0; i < columns; i++) {
            drops[i] = Math.random() * -canvas.height;
        }
    }
    initDrops();

    let colorShift = 0;

    function getThemeColors() {
        const isCyber = document.body.classList.contains('theme-cyberpunk');
        if (isCyber) {
            // Cyberpunk: cycle green / pink / cyan
            const cycle = colorShift % 3;
            return cycle === 0 ? '#00ff41' : cycle === 1 ? '#ff00aa' : '#00ffff';
        } else {
            // Pure Matrix: mostly green with subtle variation
            return (colorShift % 5 === 0) ? '#00cc33' : '#00ff41';
        }
    }

    function draw() {
        ctx.fillStyle = 'rgba(10, 10, 10, 0.075)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const currentColor = getThemeColors();
        ctx.fillStyle = currentColor;
        ctx.font = `${fontSize}px 'Courier New', monospace`;

        for (let i = 0; i < drops.length; i++) {
            const text = charArray[Math.floor(Math.random() * charArray.length)];
            ctx.fillText(text, i * fontSize, drops[i]);

            if (drops[i] > canvas.height && Math.random() > 0.97) {
                drops[i] = 0;
            }
            drops[i] += fontSize * 0.82;
        }
        
        colorShift = (colorShift + 1) % 180;
    }

    let animationFrame;
    function animate() {
        draw();
        animationFrame = requestAnimationFrame(animate);
    }
    animate();

    const container = document.querySelector('.container');
    if (container) {
        container.addEventListener('mouseenter', () => {
            canvas.style.opacity = '0.09';
        });
        container.addEventListener('mouseleave', () => {
            canvas.style.opacity = '0.18';
        });
    }

    window.addEventListener('resize', () => {
        columns = Math.floor(canvas.width / fontSize);
        initDrops();
    });
}

/**
 * Animate progress bars when skills section is visible
 */
function initProgressBarAnimation() {
    const progressBars = document.querySelectorAll('#skills .progress-bar');
    progressBars.forEach(bar => {
        bar.style.width = '0%';
    });

    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === 'class' && skillsSection.classList.contains('active')) {
                    setTimeout(() => {
                        animateProgressBars();
                    }, 160);
                }
            });
        });
        observer.observe(skillsSection, { attributes: true });
    }
}

function animateProgressBars() {
    const progressBars = document.querySelectorAll('#skills .progress-bar');
    
    progressBars.forEach((bar, index) => {
        const targetWidth = bar.style.width || '70%';
        
        bar.style.transition = 'none';
        bar.style.width = '0%';
        void bar.offsetWidth;
        
        setTimeout(() => {
            bar.style.transition = `width 1.25s cubic-bezier(0.2, 0.9, 0.3, 1) ${index * 75}ms`;
            bar.style.width = targetWidth;
        }, 45);
    });
}

/**
 * Enhanced readability / high-contrast mode toggle
 */
function initReadabilityToggle() {
    const body = document.body;

    document.addEventListener('keydown', (e) => {
        if (e.key === '/' && document.activeElement.tagName === 'BODY') {
            e.preventDefault();
            toggleHighContrastMode();
        }
    });

    console.log('%c[CYBERDECK] Press \"/\" to toggle enhanced readability / high-contrast mode.', 'color:#00ff41; font-size:9px');
}

function toggleHighContrastMode() {
    const body = document.body;
    const isEnabled = body.classList.toggle('high-contrast');

    document.querySelectorAll('.status-dot').forEach(dot => {
        const originalShadow = dot.style.boxShadow || '0 0 6px #00ff41';
        const isCyber = body.classList.contains('theme-cyberpunk');
        
        dot.style.boxShadow = isEnabled 
            ? (isCyber 
                ? '0 0 22px #39ff14, 0 0 38px #ff00aa, 0 0 55px rgba(0,255,159,0.5)' 
                : '0 0 22px #39ff14, 0 0 38px #00ff41')
            : originalShadow;
        
        setTimeout(() => {
            if (!body.classList.contains('high-contrast')) {
                dot.style.boxShadow = isCyber 
                    ? '0 0 6px #00ff41, 0 0 12px #00ffff' 
                    : '0 0 6px #00ff41, 0 0 12px #00ff41';
            }
        }, 720);
    });

    console.log(`%c[CYBERDECK] Enhanced readability mode: ${isEnabled ? 'ON' : 'OFF'}`, 'color:#00ff41; font-size:9px');
}

/**
 * Additional terminal + cyberpunk interactions
 */
function initTerminalInteractions() {
    const windows = document.querySelectorAll('.terminal-window');
    
    windows.forEach(window => {
        window.addEventListener('click', (e) => {
            if (e.target.tagName === 'A') return;

            const isCyber = document.body.classList.contains('theme-cyberpunk');
            
            // Holographic scan flash (more intense in cyberpunk)
            const flash = document.createElement('div');
            flash.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: linear-gradient(
                    to bottom,
                    transparent 25%,
                    ${isCyber ? 'rgba(255, 0, 170, 0.22)' : 'rgba(0, 255, 65, 0.12)'} 48%,
                    ${isCyber ? 'rgba(0, 255, 255, 0.15)' : 'rgba(0, 255, 65, 0.08)'} 52%,
                    transparent 75%
                );
                pointer-events: none;
                z-index: 10;
                animation: scanFlash 380ms ease-out forwards;
            `;
            
            window.style.position = 'relative';
            window.appendChild(flash);

            setTimeout(() => {
                flash.remove();
            }, 400);
        });
    });

    // Dynamic styles for cyberpunk effects
    if (!document.getElementById('matrix-dynamic-styles')) {
        const style = document.createElement('style');
        style.id = 'matrix-dynamic-styles';
        style.textContent = `
            @keyframes scanFlash {
                0% { transform: translateY(-120%); opacity: 0.7; }
                100% { transform: translateY(140%); opacity: 0; }
            }
            
            .terminal-window {
                transition: box-shadow 0.2s ease, filter 0.1s;
            }
            
            .terminal-window:hover {
                box-shadow: 0 0 18px #00ff41, 0 0 32px #ff00aa, 0 0 45px rgba(0,255,255,0.2);
            }
            
            .cyber-text {
                transition: text-shadow 0.15s;
            }
        `;
        document.head.appendChild(style);
    }

    // Easter egg: Konami + typing triggers
    let konamiCode = '';
    const konamiSequence = 'arrowuparrowuparrowuparrowarrowleftarrowarrowrightarrowarrowleftarrowarrowrightarrowba';
    
    document.addEventListener('keydown', (e) => {
        konamiCode += e.key.toLowerCase();
        
        if (konamiCode.length > 32) {
            konamiCode = konamiCode.slice(-32);
        }
        
        const lower = konamiCode.toLowerCase();
        if (lower.includes('matrix') || lower.includes(konamiSequence) || lower.includes('cyberpunk') || lower.includes('jackin')) {
            triggerMatrixGlitch(true);
            konamiCode = '';
        }
    });

    // Status indicator click - theme aware boost
    const statusIndicator = document.querySelector('.status-indicator');
    if (statusIndicator) {
        statusIndicator.addEventListener('click', () => {
            const isCyber = document.body.classList.contains('theme-cyberpunk');
            
            statusIndicator.style.transition = 'all 0.1s';
            statusIndicator.style.transform = 'scale(0.92)';
            statusIndicator.style.boxShadow = isCyber ? '0 0 25px #ff00aa' : '0 0 25px #00ff41';
            
            setTimeout(() => {
                statusIndicator.style.transform = 'scale(1)';
                statusIndicator.style.boxShadow = '';
            }, 140);
            
            document.querySelectorAll('.status-dot').forEach(dot => {
                dot.style.boxShadow = isCyber 
                    ? '0 0 25px #ff00aa, 0 0 40px #00ffff' 
                    : '0 0 25px #00ff41';
                setTimeout(() => {
                    dot.style.boxShadow = isCyber 
                        ? '0 0 6px #00ff41, 0 0 12px #00ffff' 
                        : '0 0 6px #00ff41';
                }, 650);
            });
            
            // Trigger light rain boost
            const canvas = document.getElementById('matrix-canvas');
            if (canvas) {
                canvas.style.transition = 'opacity 120ms';
                canvas.style.opacity = '0.32';
                setTimeout(() => canvas.style.opacity = '0.18', 850);
            }
        });
    }

    // Random subtle cyberpunk corruption on hero title
    const heroTitle = document.querySelector('.main-title h1');
    if (heroTitle) {
        setInterval(() => {
            if (Math.random() < 0.08) {
                const orig = heroTitle.textContent;
                heroTitle.style.transition = 'none';
                heroTitle.textContent = orig.split('').sort(() => Math.random() - 0.5).join('');
                
                setTimeout(() => {
                    heroTitle.textContent = orig;
                    heroTitle.style.transition = '';
                }, 110);
            }
        }, 14000);
    }

    console.log('%c[CYBERDECK] Terminal initialized. Click HUD STYLE button or press "S" to switch themes. Type "matrix", "cyberpunk", or use Konami for glitch. Press "/" for readability.', 'color:#00ff41; font-size:9px');
}

/**
 * Easter egg: Matrix + Cyberpunk glitch effect (enhanced)
 */
function triggerMatrixGlitch(intense = false) {
    const body = document.body;
    const isCyber = body.classList.contains('theme-cyberpunk');
    
    body.style.transition = 'filter 70ms';
    body.style.filter = intense 
        ? (isCyber ? 'hue-rotate(140deg) saturate(1.95) contrast(1.2)' : 'hue-rotate(120deg) saturate(1.9) contrast(1.15)') 
        : (isCyber ? 'hue-rotate(95deg) saturate(1.6)' : 'hue-rotate(85deg) saturate(1.5)');

    const allText = document.querySelectorAll('h1, h3, .role, .skill-name, .window-title');
    allText.forEach(el => {
        const original = el.textContent;
        el.style.transition = 'none';
        
        const glitchInterval = setInterval(() => {
            if (Math.random() > (intense ? 0.35 : 0.55)) {
                el.textContent = original.split('').sort(() => Math.random() - 0.5).join('');
            }
        }, intense ? 45 : 65);

        setTimeout(() => {
            clearInterval(glitchInterval);
            el.textContent = original;
            el.style.transition = '';
        }, intense ? 580 : 720);
    });

    setTimeout(() => {
        body.style.filter = 'none';
        body.style.transition = '';
    }, intense ? 780 : 920);

    // Rain boost + pink flash
    const canvas = document.getElementById('matrix-canvas');
    if (canvas) {
        canvas.style.transition = 'opacity 180ms';
        canvas.style.opacity = intense ? '0.42' : '0.28';
        
        setTimeout(() => {
            canvas.style.opacity = '0.18';
        }, 1100);
    }

    // Flash all windows
    document.querySelectorAll('.terminal-window').forEach(w => {
        w.style.boxShadow = isCyber 
            ? '0 0 30px #ff00aa, 0 0 50px #00ffff' 
            : '0 0 30px #00ff41';
        setTimeout(() => {
            if (w.classList.contains('active')) w.style.boxShadow = '';
        }, 650);
    });
}

/**
 * Subtle random cyberpunk flicker on active windows
 */
function initCyberpunkFlicker() {
    setInterval(() => {
        const active = document.querySelector('.terminal-window.active');
        if (active && Math.random() < 0.12) {
            active.style.transition = 'opacity 60ms';
            active.style.opacity = '0.94';
            
            setTimeout(() => {
                if (active) {
                    active.style.opacity = '1';
                    active.style.transition = '';
                }
            }, 90);
        }
    }, 5200);
}

// Expose a small API for debugging / future extensions
window.MATRIX_TERMINAL = {
    triggerGlitch: (intense) => triggerMatrixGlitch(intense || false),
    switchTab: (tabName) => {
        const tab = document.querySelector(`[data-target="${tabName}"]`);
        if (tab) tab.click();
    },
    toggleReadability: () => {
        const body = document.body;
        body.classList.toggle('high-contrast');
        console.log('%c[CYBERDECK] Readability toggled via API.', 'color:#00ff41; font-size:9px');
    },
    jackIn: () => {
        const canvas = document.getElementById('matrix-canvas');
        if (canvas) canvas.style.opacity = '0.45';
        setTimeout(() => {
            if (canvas) canvas.style.opacity = '0.18';
            triggerMatrixGlitch(true);
        }, 300);
    },
    switchStyle: () => {
        const btn = document.getElementById('style-toggle');
        if (btn) btn.click();
    }
};
