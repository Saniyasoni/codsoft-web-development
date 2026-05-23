/* ==========================================================================
   AURA // INTERACTIVE ENGINE & SCRIPTS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Custom Cursor Glow Tracking ---
    const cursorGlow = document.getElementById('custom-cursor-glow');
    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
    });

    // --- 2. Header Scroll Interactions ---
    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 3. Mobile Navigation Menu Toggle ---
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (mobileNavToggle && mainNav) {
        mobileNavToggle.addEventListener('click', () => {
            mainNav.classList.toggle('open');
            // Toggle hamburger bars to cross
            mobileNavToggle.classList.toggle('active');
            const bars = mobileNavToggle.querySelectorAll('.bar');
            if (mobileNavToggle.classList.contains('active')) {
                bars[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });

        // Close mobile nav when clicking a link
        const navLinks = mainNav.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('open');
                mobileNavToggle.classList.remove('active');
                mobileNavToggle.querySelectorAll('.bar').forEach(b => b.style.transform = 'none');
                mobileNavToggle.querySelectorAll('.bar')[1].style.opacity = '1';
            });
        });
    }

    // --- 4. Intersection Observer for Scroll Reveals ---
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(elem => revealObserver.observe(elem));

    // Active Navigation Highlight on Scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // --- 5. Interactive SVG Glasses Hotspots ---
    const hotspots = {
        'hotspot-neural': {
            index: '01 / NEURAL SYNAPSE MESH',
            title: 'Thought Sync Mesh Core',
            content: 'Combines 96 high-density biological dry electrodes along the inner carbon frame temples. Translates cortical electrical waves to system cues seamlessly.'
        },
        'hotspot-display': {
            index: '02 / RETINAL MICRO-PROJECTORS',
            title: 'Direct Retina Holographics',
            content: 'Utilizes ultra-focused, low-energy Micro-LED arrays. Superimposes sharp, high-contrast digital graphics directly onto the visual focal plane.'
        },
        'hotspot-battery': {
            index: '03 / ENERGY CONDUCTION',
            title: 'Carbon-Silicon Battery',
            content: 'Lightweight high-density battery layers fitted symmetrically along temporal sweeps. Secures up to 8 hours of active graphic overlays.'
        }
    };

    const tooltipCard = document.getElementById('hotspot-desc');
    
    if (tooltipCard) {
        Object.keys(hotspots).forEach(id => {
            const elem = document.getElementById(id);
            if (elem) {
                elem.addEventListener('mouseenter', () => {
                    const data = hotspots[id];
                    tooltipCard.classList.remove('active');
                    
                    // Small timeout to allow transition to reset
                    setTimeout(() => {
                        tooltipCard.querySelector('.tooltip-index').textContent = data.index;
                        tooltipCard.querySelector('.tooltip-title').textContent = data.title;
                        tooltipCard.querySelector('.tooltip-content').textContent = data.content;
                        tooltipCard.classList.add('active');
                    }, 150);
                });
            }
        });
    }

    // --- 6. Simulated AR HUD Viewport ---
    const hudTime = document.getElementById('hud-time');
    const hudBpm = document.getElementById('hud-bpm');
    const hudViewportBg = document.getElementById('hud-viewport-bg');
    
    // HUD Live Clock update
    setInterval(() => {
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0];
        if (hudTime) hudTime.textContent = timeStr;
    }, 1000);

    // Simulate fluctuating Biometric Heart Rate
    setInterval(() => {
        if (hudBpm) {
            const currentBpm = parseInt(hudBpm.textContent);
            const fluctuation = Math.random() > 0.5 ? 1 : -1;
            const newBpm = Math.max(65, Math.min(85, currentBpm + fluctuation));
            hudBpm.textContent = newBpm;
        }
    }, 3000);

    // HUD Toggles controller
    const hudButtons = document.querySelectorAll('.hud-module-btn');
    const hudWidgets = document.querySelectorAll('.hud-overlay-widget');

    // Show initial active widget
    const initialActiveBtn = document.querySelector('.hud-module-btn.active');
    if (initialActiveBtn) {
        const targetId = initialActiveBtn.getAttribute('data-widget');
        const widget = document.getElementById(targetId);
        if (widget) widget.classList.add('active');
    }

    hudButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetWidgetId = btn.getAttribute('data-widget');
            
            // Switch active buttons
            hudButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Switch active widgets
            hudWidgets.forEach(w => w.classList.remove('active'));
            const targetWidget = document.getElementById(targetWidgetId);
            if (targetWidget) targetWidget.classList.add('active');

            // Trigger chromatic/theme shift based on HUD type
            if (targetWidgetId === 'hud-thermal-widget') {
                hudViewportBg.style.filter = 'hue-rotate(240deg) saturate(3) contrast(1.5)';
                showToast("THERMAL SPECTRUM SPECS_V3 MOUNTED");
            } else if (targetWidgetId === 'hud-biometrics-widget') {
                hudViewportBg.style.filter = 'grayscale(1) brightness(0.6)';
                showToast("BIOMETRIC DECTECTION RADAR ACTIVE");
            } else if (targetWidgetId === 'hud-ai-widget') {
                hudViewportBg.style.filter = 'sepia(0.2) saturate(1.2) brightness(0.8)';
                showToast("SYNAPSE CO-PILOT ASSISTANCE ENGAGED");
                
                // Simulate AI dialogue change
                const dialogText = document.getElementById('ai-text');
                const dialogues = [
                    "Analyzing field of view. Pre-order logs secured. Backer count expanding by 12% hourly.",
                    "Cognitive feedback loop complete. Synapse synchronization holds stable at 98.4%.",
                    "Aura office coordinates logged. Distance: 240m. ETA: 3 minutes walking time.",
                    "Alert: Spatial overlay layers optimized. Battery reserves projected at 6.8 hours."
                ];
                dialogText.textContent = dialogues[Math.floor(Math.random() * dialogues.length)];
            } else {
                hudViewportBg.style.filter = 'none';
                showToast("HOLOGRAPHIC GPS NAVIGATION READY");
            }
        });
    });

    // --- 7. Interactive Product Builder Customizer ---
    const customizerState = {
        frame: {
            value: 'obsidian',
            label: 'Matte Obsidian',
            price: 0,
            color: '#121214',
            accent: '#8b5cf6'
        },
        lens: {
            value: 'violet',
            label: 'Neon Violet',
            price: 0,
            color: '#a855f7'
        },
        engraving: {
            text: '',
            price: 15
        },
        basePrice: 399
    };

    const frameButtons = document.querySelectorAll('#frame-controls .builder-btn');
    const lensButtons = document.querySelectorAll('#lens-controls .builder-btn');
    const engravingInput = document.getElementById('engraving-input');
    
    // Function to update global CSS custom variables for Vector graphics
    function updateSVGVectors() {
        const root = document.documentElement;
        
        // Frame parameters
        root.style.setProperty('--frame-color', customizerState.frame.color);
        root.style.setProperty('--frame-accent', customizerState.frame.accent);
        
        // Lens Tint parameters
        root.style.setProperty('--tint-color', customizerState.lens.color);

        // Engraving updates on active SVG
        const activeTextRender = document.getElementById('engraving-render-active');
        if (activeTextRender) {
            activeTextRender.textContent = customizerState.engraving.text.toUpperCase();
        }
    }

    // Function to calculate and render totals
    function calculatePrice() {
        let total = customizerState.basePrice;
        
        // Frame armor upgrades
        const frameAddonRow = document.getElementById('frame-addon-row');
        if (customizerState.frame.price > 0) {
            total += customizerState.frame.price;
            document.getElementById('frame-addon-name').textContent = `Frame Armor (${customizerState.frame.label}):`;
            document.getElementById('frame-addon-price').textContent = `+$${customizerState.frame.price.toFixed(2)}`;
            frameAddonRow.style.display = 'flex';
        } else {
            frameAddonRow.style.display = 'none';
        }

        // Lens tint upgrades
        const lensAddonRow = document.getElementById('lens-addon-row');
        if (customizerState.lens.price > 0) {
            total += customizerState.lens.price;
            document.getElementById('lens-addon-name').textContent = `Lens Tint (${customizerState.lens.label}):`;
            document.getElementById('lens-addon-price').textContent = `+$${customizerState.lens.price.toFixed(2)}`;
            lensAddonRow.style.display = 'flex';
        } else {
            lensAddonRow.style.display = 'none';
        }

        // Laser engraving pricing
        const engravingAddonRow = document.getElementById('engraving-addon-row');
        if (customizerState.engraving.text.length > 0) {
            total += customizerState.engraving.price;
            engravingAddonRow.style.display = 'flex';
        } else {
            engravingAddonRow.style.display = 'none';
        }

        // Write total estimate
        const totalEstimateRender = document.getElementById('total-price-render');
        if (totalEstimateRender) {
            totalEstimateRender.textContent = `$${total.toFixed(2)}`;
        }
    }

    // Frame click actions
    frameButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            frameButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            customizerState.frame.value = btn.getAttribute('data-value');
            customizerState.frame.label = btn.querySelector('.btn-swatch-label').childNodes[0].textContent.trim();
            customizerState.frame.price = parseInt(btn.getAttribute('data-price'));
            customizerState.frame.color = btn.getAttribute('data-color');
            customizerState.frame.accent = btn.getAttribute('data-accent');

            updateSVGVectors();
            calculatePrice();
            showToast(`Frame upgraded: ${customizerState.frame.label}`);
        });
    });

    // Lens click actions
    lensButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            lensButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            customizerState.lens.value = btn.getAttribute('data-value');
            customizerState.lens.label = btn.querySelector('.btn-swatch-label').childNodes[0].textContent.trim();
            customizerState.lens.price = parseInt(btn.getAttribute('data-price'));
            customizerState.lens.color = btn.getAttribute('data-color');

            updateSVGVectors();
            calculatePrice();
            showToast(`Lens tint shifted: ${customizerState.lens.label}`);
        });
    });

    // Engraving input keyup/change actions
    if (engravingInput) {
        engravingInput.addEventListener('input', (e) => {
            customizerState.engraving.text = e.target.value;
            updateSVGVectors();
            calculatePrice();
        });
    }

    // Initialize customizer elements
    updateSVGVectors();
    calculatePrice();


    // --- 8. Technical Testimonial Slider ---
    const slides = document.querySelectorAll('.testimonial-slide');
    const dotWrapper = document.getElementById('slider-dots');
    const prevBtn = document.getElementById('prev-testimonial');
    const nextBtn = document.getElementById('next-testimonial');
    let currentSlideIndex = 0;

    function renderActiveSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            slide.style.display = 'none';
        });
        
        slides[index].style.display = 'block';
        // Minor timeout to force CSS transition/opacity triggers
        setTimeout(() => {
            slides[index].classList.add('active');
        }, 50);

        // Update Dots styling
        const dots = dotWrapper.querySelectorAll('.dot');
        dots.forEach((dot, i) => {
            dot.classList.remove('active');
            if (i === index) dot.classList.add('active');
        });
    }

    // Setup active dots trigger
    if (dotWrapper) {
        const dots = dotWrapper.querySelectorAll('.dot');
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                currentSlideIndex = parseInt(dot.getAttribute('data-index'));
                renderActiveSlide(currentSlideIndex);
            });
        });
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
            renderActiveSlide(currentSlideIndex);
        });

        nextBtn.addEventListener('click', () => {
            currentSlideIndex = (currentSlideIndex + 1) % slides.length;
            renderActiveSlide(currentSlideIndex);
        });
    }

    // Auto-advance reviews slider every 10 seconds
    setInterval(() => {
        currentSlideIndex = (currentSlideIndex + 1) % slides.length;
        renderActiveSlide(currentSlideIndex);
    }, 10000);

    // Initial Testimonial render
    renderActiveSlide(0);


    // --- 9. Smooth FAQ Accordion ---
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        const panel = item.querySelector('.faq-panel');
        
        trigger.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');
            
            // Close all items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('open');
                otherItem.querySelector('.faq-panel').style.maxHeight = null;
                otherItem.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
            });

            // If selected item was closed, open it now
            if (!isOpen) {
                item.classList.add('open');
                trigger.setAttribute('aria-expanded', 'true');
                // Calculate and assign direct scroll height for smooth transitioning
                panel.style.maxHeight = `${panel.scrollHeight}px`;
            }
        });
    });


    // --- 10. Pre-Order Sidebar Checkout Drawer ---
    const checkoutDrawer = document.getElementById('checkout-drawer');
    const drawerBackdrop = document.getElementById('drawer-backdrop');
    const openDrawerBtns = document.querySelectorAll('.open-drawer-btn');
    const closeDrawerBtn = document.getElementById('close-drawer');
    const preorderForm = document.getElementById('preorder-form');
    const successView = document.getElementById('checkout-success');
    const closeSuccessBtn = document.getElementById('close-success-btn');

    function openCheckoutDrawer() {
        // Prepare data summary card variables
        document.getElementById('summary-frame-name').textContent = customizerState.frame.label;
        document.getElementById('summary-frame-price').textContent = `+$${customizerState.frame.price}`;
        
        document.getElementById('summary-lens-name').textContent = customizerState.lens.label;
        document.getElementById('summary-lens-price').textContent = `+$${customizerState.lens.price}`;
        
        const engraveName = customizerState.engraving.text.length > 0 ? `"${customizerState.engraving.text.toUpperCase()}"` : 'None';
        const engraveCost = customizerState.engraving.text.length > 0 ? `+$${customizerState.engraving.price}` : '+$0';
        document.getElementById('summary-engrave-text').textContent = engraveName;
        document.getElementById('summary-engrave-price').textContent = engraveCost;

        // Calculate direct total
        let summaryTotal = customizerState.basePrice + customizerState.frame.price + customizerState.lens.price;
        if (customizerState.engraving.text.length > 0) summaryTotal += customizerState.engraving.price;
        
        document.getElementById('summary-total-price').textContent = `$${summaryTotal.toFixed(2)}`;

        // Open elements
        checkoutDrawer.classList.add('open');
        drawerBackdrop.classList.add('open');
        document.body.style.overflow = 'hidden'; // Block background scroll
    }

    function closeCheckoutDrawer() {
        checkoutDrawer.classList.remove('open');
        drawerBackdrop.classList.remove('open');
        document.body.style.overflow = 'auto'; // Restore scroll
        
        // Reset view panel forms
        setTimeout(() => {
            preorderForm.style.display = 'flex';
            successView.style.display = 'none';
        }, 500);
    }

    openDrawerBtns.forEach(btn => {
        btn.addEventListener('click', openCheckoutDrawer);
    });

    if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeCheckoutDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeCheckoutDrawer);

    // Form Submission Actions
    if (preorderForm) {
        preorderForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Build custom client preorder object
            const preOrderClient = {
                name: document.getElementById('checkout-name').value,
                email: document.getElementById('checkout-email').value,
                region: document.getElementById('checkout-region').value,
                newsletter: document.getElementById('checkout-newsletter').checked,
                frame: customizerState.frame.label,
                lens: customizerState.lens.label,
                engraving: customizerState.engraving.text,
                date: new Date().toISOString()
            };

            // Save slots directly in client browser DB
            localStorage.setItem('AURA_SECURE_PREORDER', JSON.stringify(preOrderClient));

            // Generate cryptographic key slots
            const randHex = () => Math.floor((1 + Math.random()) * 0x10000).toString(16).substring(1).toUpperCase();
            const cryptToken = `AURA-${randHex()}${randHex()}-${randHex()}`;
            document.getElementById('confirmation-token').textContent = cryptToken;

            // Increment backer count locally for positive feedback loop
            const backerCountElem = document.getElementById('backer-count');
            if (backerCountElem) {
                let currentCount = parseInt(backerCountElem.textContent.replace(',', '').replace('+', ''));
                backerCountElem.textContent = `${(currentCount + 1).toLocaleString()}+`;
            }

            // Hide Form and reveal confirmation pane
            preorderForm.style.display = 'none';
            successView.style.display = 'flex';
            showToast("DATA TRANSMISSION SUCCESSFULLY ENCRYPTED");
        });
    }

    if (closeSuccessBtn) {
        closeSuccessBtn.addEventListener('click', closeCheckoutDrawer);
    }


    // --- 11. Global Toast Notifications Helper ---
    const toastNode = document.getElementById('toast-notify');
    const toastText = document.getElementById('toast-text');
    let toastTimeout;

    function showToast(message) {
        if (!toastNode || !toastText) return;
        
        clearTimeout(toastTimeout);
        toastText.textContent = message.toUpperCase();
        toastNode.classList.add('active');

        toastTimeout = setTimeout(() => {
            toastNode.classList.remove('active');
        }, 3500);
    }

    // --- 12. Footer Newsletter Dispatch validation ---
    const footerForm = document.getElementById('footer-newsletter-form');
    if (footerForm) {
        footerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('newsletter-email');
            
            // Save email in browser cache
            localStorage.setItem('AURA_NEWSLETTER_SUBSCRIBER', emailInput.value);
            
            showToast("SYNAPSE DISPATCH SUBSCRIPTION REGISTERED");
            emailInput.value = '';
        });
    }

});
