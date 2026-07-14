/**
 * MATRIX TERMINAL PORTFOLIO - JS
 * Features:
 * - Digital rain canvas (Matrix style katakana)
 * - Typewriter effect on hero
 * - Tab navigation between terminal windows
 * - Keyboard shortcuts
 * - Click interactions + subtle glitch effects
 * - Konami code + matrix easter eggs
 * - High contrast readability toggle
 * - Dedicated Matrix Node Link Overlay (Establish Connection)
 * - Initiative Image Popup Overlay (click images for full visualization)
 * 
 * NOTE: Skill matrices / progress bars removed per requirements.
 * Replaced with qualitative Capabilities Narrative section.
 */

(function() {
    'use strict';

    // ============================================
    // CONFIG & STATE
    // ============================================
    const MATRIX_TERMINAL = {
        version: '4.2.1',
        theme: 'matrix',
        rainActive: true
    };

    let currentTab = 'initiatives';
    let rainInterval = null;
    let overlayOpen = false;
    let imageOverlayOpen = false;

    // ============================================
    // MATRIX DIGITAL RAIN (Canvas)
    // ============================================
    function initMatrixRain() {
        const canvas = document.getElementById('matrix-canvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d', { alpha: true });
        
        // Resize handler
        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Authentic Matrix characters (katakana + symbols)
        const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789$#@%&*+-=<>?';
        const charArray = chars.split('');
        
        const fontSize = 15;
        let columns = Math.floor(canvas.width / fontSize);
        let drops = Array(columns).fill(1);

        function drawRain() {
            // Fade trail effect
            ctx.fillStyle = 'rgba(10, 10, 10, 0.08)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = '#00ff41';
            ctx.font = `${fontSize}px 'Share Tech Mono', monospace`;

            for (let i = 0; i < drops.length; i++) {
                const text = charArray[Math.floor(Math.random() * charArray.length)];
                const x = i * fontSize;
                const y = drops[i] * fontSize;

                ctx.fillText(text, x, y);

                // Reset drop randomly or when off screen
                if (y > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }

        // Start animation
        if (rainInterval) clearInterval(rainInterval);
        rainInterval = setInterval(drawRain, 55);

        // Pause rain when tab is hidden (performance)
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                if (rainInterval) {
                    clearInterval(rainInterval);
                    rainInterval = null;
                }
            } else if (!rainInterval && MATRIX_TERMINAL.rainActive) {
                rainInterval = setInterval(drawRain, 55);
            }
        });

        // Expose control
        MATRIX_TERMINAL.stopRain = () => {
            if (rainInterval) {
                clearInterval(rainInterval);
                rainInterval = null;
            }
            MATRIX_TERMINAL.rainActive = false;
        };

        MATRIX_TERMINAL.startRain = () => {
            if (!rainInterval) {
                rainInterval = setInterval(drawRain, 55);
            }
            MATRIX_TERMINAL.rainActive = true;
        };

        console.log('%c[MATRIX] Digital rain initialized', 'color:#00ff41');
    }

    // ============================================
    // TYPEWRITER EFFECT
    // ============================================
    function initTypewriter() {
        const el = document.getElementById('typewriter');
        if (!el) return;

        const messages = [
            "INITIALIZING SECURE SESSION...",
            "LOADING ENTERPRISE ARCHITECT PROFILE...",
            "ACCESSING CAPABILITIES NARRATIVE...",
            "CONNECTING TO M365 NODE...",
            "SYSTEM READY. AWAITING INPUT."
        ];

        let msgIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let currentText = '';

        function type() {
            const fullText = messages[msgIndex];

            if (isDeleting) {
                currentText = fullText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                currentText = fullText.substring(0, charIndex + 1);
                charIndex++;
            }

            el.textContent = currentText;

            let typeSpeed = isDeleting ? 35 : 65;

            if (!isDeleting && charIndex === fullText.length) {
                typeSpeed = 1600; // pause at end
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                msgIndex = (msgIndex + 1) % messages.length;
                typeSpeed = 420;
            }

            setTimeout(type, typeSpeed);
        }

        // Start after short delay
        setTimeout(type, 850);
    }

    // ============================================
    // TAB NAVIGATION
    // ============================================
    function initTabs() {
        const tabs = document.querySelectorAll('.tab-btn');
        const windows = document.querySelectorAll('.terminal-window');

        function switchTab(tabId) {
            // Deactivate all
            tabs.forEach(t => t.classList.remove('active'));
            windows.forEach(w => w.classList.remove('active'));

            // Activate target
            const activeTab = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
            const activeWindow = document.getElementById(tabId);

            if (activeTab) activeTab.classList.add('active');
            if (activeWindow) {
                activeWindow.classList.add('active');
            }

            currentTab = tabId;

            // Subtle flash effect on tab switch
            if (activeWindow) {
                activeWindow.style.transition = 'none';
                activeWindow.style.boxShadow = '0 0 0 3px rgba(0,255,65,0.4)';
                setTimeout(() => {
                    if (activeWindow) {
                        activeWindow.style.transition = 'box-shadow 0.3s ease';
                        activeWindow.style.boxShadow = '0 0 5px #00ff41, 0 0 10px #00ff41';
                    }
                }, 120);
            }
        }

        // Click handlers
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const tabId = tab.getAttribute('data-tab');
                switchTab(tabId);
            });
        });

        // Keyboard navigation (] cycles tabs)
        document.addEventListener('keydown', (e) => {
            if (e.key === ']' || e.key === '}') {
                e.preventDefault();
                // Updated tab order: initiatives → experience → capabilities → certs
                const tabIds = ['initiatives', 'experience', 'capabilities', 'certs'];
                let idx = tabIds.indexOf(currentTab);
                idx = (idx + 1) % tabIds.length;
                switchTab(tabIds[idx]);
            }
        });

        // Expose API
        MATRIX_TERMINAL.switchTab = switchTab;
    }

    // ============================================
    // CLICK INTERACTIONS & GLITCHES
    // ============================================
    function initInteractions() {
        // Hero title glitch on click
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            heroTitle.addEventListener('click', () => {
                heroTitle.classList.add('matrix-glitch');
                setTimeout(() => {
                    heroTitle.classList.remove('matrix-glitch');
                }, 420);
                
                // Randomly trigger rain boost
                if (Math.random() > 0.6) {
                    triggerRainBoost();
                }
            });
        }

        // Status bar click = scan effect
        const statusBar = document.querySelector('.status-bar');
        if (statusBar) {
            statusBar.addEventListener('click', () => {
                const flash = document.createElement('div');
                flash.style.cssText = 'position:absolute;top:0;left:0;right:0;height:100%;background:rgba(0,255,65,0.15);pointer-events:none;z-index:10;';
                statusBar.style.position = 'relative';
                statusBar.appendChild(flash);
                
                setTimeout(() => flash.remove(), 180);
                
                // Trigger a quick matrix glitch on body
                document.body.classList.add('matrix-glitch');
                setTimeout(() => document.body.classList.remove('matrix-glitch'), 380);
            });
        }

        // Terminal window click = subtle scan
        document.querySelectorAll('.terminal-window').forEach(win => {
            win.addEventListener('click', (e) => {
                if (e.target.closest('.matrix-link') || e.target.closest('.tab-btn')) return;
                
                const scan = document.createElement('div');
                scan.style.cssText = `
                    position:absolute;top:0;left:0;right:0;height:3px;
                    background:linear-gradient(transparent, #00ff41, transparent);
                    opacity:0.6;pointer-events:none;z-index:20;
                    animation: scanline-move 0.6s linear forwards;
                `;
                win.style.position = 'relative';
                win.appendChild(scan);
                
                setTimeout(() => scan.remove(), 700);
            });
        });

        // Add scanline animation dynamically
        const style = document.createElement('style');
        style.textContent = `
            @keyframes scanline-move {
                0% { top: 0; }
                100% { top: 100%; }
            }
        `;
        document.head.appendChild(style);

        // Footer status click = easter egg hint
        const footer = document.querySelector('.matrix-footer');
        if (footer) {
            footer.addEventListener('click', () => {
                const status = footer.querySelector('.footer-status');
                if (status) {
                    status.style.transition = 'all .2s';
                    status.style.color = '#ffffff';
                    setTimeout(() => {
                        if (status) status.style.color = '';
                    }, 600);
                }
            });
        }
    }

    // ============================================
    // RAIN BOOST (for interactions)
    // ============================================
    function triggerRainBoost() {
        const canvas = document.getElementById('matrix-canvas');
        if (!canvas || !MATRIX_TERMINAL.rainActive) return;

        const ctx = canvas.getContext('2d');
        const originalOpacity = canvas.style.opacity || '0.65';
        
        canvas.style.transition = 'opacity 0.1s';
        canvas.style.opacity = '0.95';

        // Temporarily speed up rain by clearing and redrawing faster
        if (rainInterval) clearInterval(rainInterval);
        
        let boostCount = 0;
        const boostInterval = setInterval(() => {
            boostCount++;
            if (boostCount > 9) {
                clearInterval(boostInterval);
                if (MATRIX_TERMINAL.rainActive) {
                    rainInterval = setInterval(() => {
                        // Re-run the draw function (closure captured)
                        const ctx2 = canvas.getContext('2d');
                        ctx2.fillStyle = 'rgba(10, 10, 10, 0.08)';
                        ctx2.fillRect(0, 0, canvas.width, canvas.height);
                        ctx2.fillStyle = '#00ff41';
                        ctx2.font = `15px 'Share Tech Mono', monospace`;
                        
                        // Simplified redraw
                        const cols = Math.floor(canvas.width / 15);
                        for (let i = 0; i < cols; i++) {
                            if (Math.random() > 0.6) {
                                const char = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789$#@%&*+-=<>?'[Math.floor(Math.random() * 60)];
                                ctx2.fillText(char, i * 15, Math.random() * canvas.height);
                            }
                        }
                    }, 55);
                }
                canvas.style.opacity = originalOpacity;
            }
        }, 40);
    }

    // ============================================
    // DEDICATED MATRIX NODE LINK OVERLAY
    // ============================================
    function initNodeLinkOverlay() {
        const btn = document.getElementById('node-link-btn');
        const overlay = document.getElementById('node-link-overlay');
        const closeBtn = overlay ? overlay.querySelector('.overlay-close') : null;
        const backdrop = overlay ? overlay.querySelector('.overlay-backdrop') : null;

        if (!btn || !overlay) {
            console.warn('[MATRIX] Node link overlay elements not found');
            return;
        }

        // Open overlay
        function showNodeOverlay() {
            overlay.classList.add('active');
            overlay.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden'; // prevent background scroll
            overlayOpen = true;

            // Trigger subtle glitch + rain boost for thematic effect
            setTimeout(() => {
                document.body.classList.add('matrix-glitch');
                setTimeout(() => document.body.classList.remove('matrix-glitch'), 380);
            }, 80);

            if (MATRIX_TERMINAL.rainActive) {
                triggerRainBoost();
            }

            // Focus first copy button for accessibility
            setTimeout(() => {
                const firstCopy = overlay.querySelector('.copy-btn');
                if (firstCopy) firstCopy.focus();
            }, 320);

            console.log('%c[MATRIX] Node link overlay opened', 'color:#00ff41');
        }

        // Close overlay
        function hideNodeOverlay() {
            overlay.classList.remove('active');
            overlay.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            overlayOpen = false;

            // Subtle close feedback
            setTimeout(() => {
                if (btn) btn.focus();
            }, 120);

            console.log('%c[MATRIX] Node link overlay closed', 'color:#00aa22');
        }

        // Button click
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            showNodeOverlay();
        });

        // Close button
        if (closeBtn) {
            closeBtn.addEventListener('click', hideNodeOverlay);
        }

        // Backdrop click (outside panel)
        if (backdrop) {
            backdrop.addEventListener('click', hideNodeOverlay);
        }

        // Click on panel itself does nothing (prevent close)
        const panel = overlay.querySelector('.overlay-panel');
        if (panel) {
            panel.addEventListener('click', (e) => {
                e.stopPropagation();
            });
        }

        // Copy-to-clipboard handlers
        overlay.querySelectorAll('.copy-btn').forEach(copyBtn => {
            copyBtn.addEventListener('click', async (e) => {
                e.preventDefault();
                const textToCopy = copyBtn.getAttribute('data-copy');
                if (!textToCopy) return;

                try {
                    await navigator.clipboard.writeText(textToCopy);

                    // Visual feedback: change text temporarily
                    const originalText = copyBtn.textContent;
                    copyBtn.textContent = 'COPIED';
                    copyBtn.classList.add('copied');

                    // Flash effect on contact
                    const contact = copyBtn.closest('.node-contact');
                    if (contact) {
                        contact.style.transition = 'box-shadow 0.1s';
                        contact.style.boxShadow = '0 0 0 3px #00ff41';
                        setTimeout(() => {
                            if (contact) contact.style.boxShadow = '';
                        }, 420);
                    }

                    setTimeout(() => {
                        if (copyBtn) {
                            copyBtn.textContent = originalText;
                            copyBtn.classList.remove('copied');
                        }
                    }, 1400);
                } catch (err) {
                    // Fallback for older browsers / no clipboard API
                    console.warn('[MATRIX] Clipboard API failed, using fallback');
                    const textarea = document.createElement('textarea');
                    textarea.value = textToCopy;
                    document.body.appendChild(textarea);
                    textarea.select();
                    document.execCommand('copy');
                    document.body.removeChild(textarea);

                    const originalText = copyBtn.textContent;
                    copyBtn.textContent = 'COPIED';
                    setTimeout(() => {
                        if (copyBtn) copyBtn.textContent = originalText;
                    }, 1400);
                }
            });
        });

        // Expose API
        MATRIX_TERMINAL.showNodeLink = showNodeOverlay;
        MATRIX_TERMINAL.hideNodeLink = hideNodeOverlay;
    }

    // ============================================
    // INITIATIVE IMAGE POPUP OVERLAY
    // Similar UX to Node Link overlay for better visualization
    // ============================================
    function initInitiativeImagePopup() {
        const overlay = document.getElementById('initiative-image-overlay');
        const closeBtn = overlay ? overlay.querySelector('.image-close') : null;
        const backdrop = overlay ? overlay.querySelector('.image-backdrop') : null;
        const imgEl = document.getElementById('image-overlay-img');
        const titleEl = document.getElementById('image-overlay-title-text');
        const descEl = document.getElementById('image-overlay-desc');

        if (!overlay || !imgEl || !titleEl || !descEl) {
            console.warn('[MATRIX] Initiative image overlay elements not found');
            return;
        }

        // Show popup with data
        function showImagePopup(imgSrc, title, description) {
            // Populate content
            imgEl.src = imgSrc;
            imgEl.alt = title || 'Initiative visualization';
            titleEl.textContent = title || 'INITIATIVE VISUALIZATION';
            descEl.textContent = description || '';

            // Activate overlay
            overlay.classList.add('active');
            overlay.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            imageOverlayOpen = true;

            // Thematic effects (glitch + rain boost) like node link
            setTimeout(() => {
                document.body.classList.add('matrix-glitch');
                setTimeout(() => document.body.classList.remove('matrix-glitch'), 380);
            }, 80);

            if (MATRIX_TERMINAL.rainActive) {
                triggerRainBoost();
            }

            // Focus close button for accessibility
            setTimeout(() => {
                if (closeBtn) closeBtn.focus();
            }, 280);

            console.log('%c[MATRIX] Initiative image popup opened', 'color:#00ff41');
        }

        // Hide popup
        function hideImagePopup() {
            overlay.classList.remove('active');
            overlay.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            imageOverlayOpen = false;

            // Clear image src to free memory (optional)
            setTimeout(() => {
                if (imgEl) imgEl.src = '';
            }, 200);

            console.log('%c[MATRIX] Initiative image popup closed', 'color:#00aa22');
        }

        // Attach click handlers to all initiative images
        document.querySelectorAll('.initiative-example').forEach(img => {
            img.addEventListener('click', (e) => {
                e.preventDefault();

                const initiative = img.closest('.initiative');
                if (!initiative) return;

                const titleElInDom = initiative.querySelector('.section-sub');
                const descElInDom = initiative.querySelector('p');

                const title = titleElInDom ? titleElInDom.textContent.trim() : '';
                let description = descElInDom ? descElInDom.textContent.trim() : '';

                // Truncate description for popup if too long
                if (description.length > 420) {
                    description = description.substring(0, 417) + '...';
                }

                showImagePopup(img.src, title, description);
            });

            // Add visual hint that image is clickable (title attribute)
            if (!img.getAttribute('title')) {
                img.setAttribute('title', 'Click to view full size in secure visualizer');
            }
        });

        // Close button
        if (closeBtn) {
            closeBtn.addEventListener('click', hideImagePopup);
        }

        // Backdrop click
        if (backdrop) {
            backdrop.addEventListener('click', hideImagePopup);
        }

        // Prevent close when clicking inside panel
        const panel = overlay.querySelector('.image-panel');
        if (panel) {
            panel.addEventListener('click', (e) => {
                e.stopPropagation();
            });
        }

        // Expose API
        MATRIX_TERMINAL.showInitiativeImage = (src, title, desc) => showImagePopup(src, title, desc);
        MATRIX_TERMINAL.hideInitiativeImage = hideImagePopup;
    }

    // ============================================
    // KEYBOARD SHORTCUTS & EASTER EGGS
    // ============================================
    function initKeyboard() {
        let konami = [];
        const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

        document.addEventListener('keydown', (e) => {
            // Konami code
            konami.push(e.key);
            if (konami.length > konamiCode.length) konami.shift();

            if (konami.join(',') === konamiCode.join(',')) {
                konami = [];
                triggerMatrixGlitch(true);
                showEasterEggMessage('KONAMI CODE ACCEPTED — MATRIX ACCESS GRANTED');
                setTimeout(() => {
                    document.body.style.transition = 'filter 1.2s';
                    document.body.style.filter = 'hue-rotate(120deg) saturate(1.4)';
                    setTimeout(() => {
                        document.body.style.filter = '';
                        document.body.style.transition = '';
                    }, 1600);
                }, 300);
            }

            // '/' = toggle high contrast readability
            if (e.key === '/' && document.activeElement.tagName === 'BODY') {
                e.preventDefault();
                toggleHighContrastMode();
            }

            // 'r' = restart rain
            if ((e.key === 'r' || e.key === 'R') && document.activeElement.tagName === 'BODY') {
                e.preventDefault();
                const canvas = document.getElementById('matrix-canvas');
                if (canvas) {
                    MATRIX_TERMINAL.stopRain && MATRIX_TERMINAL.stopRain();
                    setTimeout(() => {
                        MATRIX_TERMINAL.startRain && MATRIX_TERMINAL.startRain();
                    }, 120);
                }
            }

            // 'm' = trigger matrix glitch
            if ((e.key === 'm' || e.key === 'M') && document.activeElement.tagName === 'BODY') {
                e.preventDefault();
                triggerMatrixGlitch();
            }

            // ESC = close overlays if open (node link or image popup)
            if (e.key === 'Escape' || e.key === 'Esc') {
                const nodeOverlay = document.getElementById('node-link-overlay');
                const imageOverlay = document.getElementById('initiative-image-overlay');

                if (imageOverlay && imageOverlay.classList.contains('active')) {
                    e.preventDefault();
                    MATRIX_TERMINAL.hideInitiativeImage && MATRIX_TERMINAL.hideInitiativeImage();
                } else if (nodeOverlay && nodeOverlay.classList.contains('active')) {
                    e.preventDefault();
                    MATRIX_TERMINAL.hideNodeLink && MATRIX_TERMINAL.hideNodeLink();
                }
            }

            // 'c' or 'C' = quick open node link (when not typing)
            if ((e.key === 'c' || e.key === 'C') && document.activeElement.tagName === 'BODY' && !overlayOpen && !imageOverlayOpen) {
                e.preventDefault();
                MATRIX_TERMINAL.showNodeLink && MATRIX_TERMINAL.showNodeLink();
            }
        });

        // Global console hint
        console.log('%c[MATRIX] Keyboard: ] = cycle tabs | / = high-contrast | r = restart rain | m = glitch | c = node link | ESC = close overlay | Konami code for surprise', 'color:#00aa22');
    }

    function triggerMatrixGlitch(intense = false) {
        const body = document.body;
        body.classList.add('matrix-glitch');
        
        if (intense) {
            body.style.transition = 'transform 0.1s';
            body.style.transform = 'translate(1px, -1px)';
            
            setTimeout(() => {
                body.style.transform = 'translate(-1px, 1px)';
            }, 80);
            
            setTimeout(() => {
                body.style.transform = '';
                body.style.transition = '';
            }, 260);
        }
        
        setTimeout(() => {
            body.classList.remove('matrix-glitch');
        }, intense ? 520 : 380);
    }

    function showEasterEggMessage(text) {
        const msg = document.createElement('div');
        msg.style.cssText = `
            position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%);
            background: #001100; color: #00ff41; border: 1px solid #00ff41;
            padding: 10px 22px; font-family: 'VT323', monospace; font-size: 15px;
            box-shadow: 0 0 12px #00ff41; z-index: 99999; white-space: nowrap;
            animation: fadeInOut 2.8s forwards;
        `;
        msg.textContent = text;
        document.body.appendChild(msg);

        setTimeout(() => {
            if (msg && msg.parentNode) msg.parentNode.removeChild(msg);
        }, 3000);
    }

    // ============================================
    // HIGH CONTRAST READABILITY TOGGLE
    // ============================================
    function toggleHighContrastMode() {
        const body = document.body;
        const isHigh = body.classList.toggle('high-contrast');
        
        // Persist preference
        try {
            localStorage.setItem('matrix-high-contrast', isHigh ? '1' : '0');
        } catch (e) {}

        // Visual feedback
        const flash = document.createElement('div');
        flash.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,255,65,0.08);pointer-events:none;z-index:99998;';
        document.body.appendChild(flash);
        setTimeout(() => flash.remove(), 180);

        console.log(`%c[MATRIX] High-contrast mode: ${isHigh ? 'ON' : 'OFF'}`, 'color:#00aa22');
    }

    function initReadabilityToggle() {
        // Restore saved preference
        try {
            if (localStorage.getItem('matrix-high-contrast') === '1') {
                document.body.classList.add('high-contrast');
            }
        } catch (e) {}

        // Expose
        MATRIX_TERMINAL.toggleHighContrast = toggleHighContrastMode;
    }

    // ============================================
    // INITIALIZATION
    // ============================================
    function initialize() {
        console.log('%c[MATRIX TERMINAL] Initializing Jaime López Portfolio...', 'color:#00ff41; font-family:monospace');

        // Core systems
        initMatrixRain();
        initTypewriter();
        initTabs();
        initInteractions();
        initKeyboard();
        initReadabilityToggle();
        initNodeLinkOverlay();   // Node Link Overlay
        initInitiativeImagePopup(); // NEW: Initiative images open in popup

        // Boot sequence: show first tab (initiatives)
        setTimeout(() => {
            const firstWindow = document.getElementById('initiatives');
            if (firstWindow) {
                firstWindow.classList.add('active');
            }
        }, 420);

        // Welcome message in console
        setTimeout(() => {
            console.log('%c[MATRIX] Welcome to the grid. Press / for high-contrast mode. Press C for Node Link. Click initiative images for full view. Try the Konami code.', 'color:#008822');
        }, 2200);

        // Global API exposure
        window.MATRIX_TERMINAL = MATRIX_TERMINAL;
        window.triggerMatrixGlitch = triggerMatrixGlitch;

        // Mark ready
        document.body.setAttribute('data-matrix-ready', 'true');
    }

    // Boot when DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize);
    } else {
        initialize();
    }

})();