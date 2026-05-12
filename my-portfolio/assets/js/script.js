document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinksContainer = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
        });
    }

    // 2. Game Expansion Logic
    const playTriggers = document.querySelectorAll('.play-trigger');
    playTriggers.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const target = document.getElementById(targetId);
            if (target) {
                target.classList.toggle('active');
                btn.textContent = target.classList.contains('active') ? 'Close Game' : 'Play Game';
            }
        });
    });

    // 3. Typewriter Effect

    const typewriterElement = document.getElementById('typewriter');
    const roles = [
        "Social Marketer",
        "Psycho-social Counsellor",
        "Strategic Researcher",
        "Digital Enthusiast"
    ];
    
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at the end
            
            // 04 — Role tag pop-in
            const pillContainer = document.getElementById('pill-container');
            const roleColors = ['#006b3f', '#fdb913', '#ce1126', '#3498db'];
            if (pillContainer) {
                const pill = document.createElement('div');
                pill.className = 'role-pill';
                pill.textContent = currentRole;
                pill.style.background = roleColors[roleIndex % roleColors.length];
                pillContainer.innerHTML = '';
                pillContainer.appendChild(pill);
                setTimeout(() => pill.classList.add('pill-fade-out'), 1700);
            }
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    if (typewriterElement) {
        type();
    }

    // 3. Smooth Scroll and Reveal
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if (menuToggle && menuToggle.classList.contains('active')) {
                menuToggle.classList.remove('active');
                navLinksContainer.classList.remove('active');
            }
            const href = link.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
            }
        });
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.service-card, .timeline-item, .mission-text, .hero-content').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

    // 4. Contact Form Handling
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.textContent;
            btn.textContent = 'Message Sent Successfully';
            btn.style.background = '#27ae60';
            contactForm.reset();
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
            }, 3000);
        });
    }

    // 5. Synergy Problem Simulation Logic
    const problemArea = document.getElementById('problem-area');
    const spannerTool = document.getElementById('spanner-tool');
    const strategyBtn = document.getElementById('use-strategy');
    const gameInstr = document.getElementById('game-instr');
    let attempts = 0;
    let isAligned = false;
    let problemCount = 2;

    if (problemArea) {
        function initNode(node) {
            const escape = () => {
                if (isAligned) return;
                attempts++;
                
                // Random position within parent
                const x = Math.random() * 80;
                const y = Math.random() * 80;
                node.style.left = `${x}%`;
                node.style.top = `${y}%`;

                // DUPLICATE logic: if under 10 nodes, create a new one on every 2nd attempt
                if (problemCount < 10 && attempts % 2 === 0) {
                    problemCount++;
                    const newNode = document.createElement('div');
                    newNode.className = 'problem-node';
                    newNode.textContent = `Problem ${problemCount}`;
                    newNode.style.position = 'absolute';
                    newNode.style.left = `${Math.random() * 80}%`;
                    newNode.style.top = `${Math.random() * 80}%`;
                    problemArea.appendChild(newNode);
                    initNode(newNode);
                }

                if (attempts >= 6 && spannerTool.style.display === 'none') {
                    spannerTool.style.display = 'block';
                    gameInstr.textContent = "Chasing these creates even more chaos...";
                }
            };

            node.addEventListener('mouseenter', escape);
            node.addEventListener('click', escape);
        }

        // Initialize starting nodes
        document.querySelectorAll('.problem-node').forEach(node => initNode(node));

        if (strategyBtn) {
            strategyBtn.addEventListener('click', () => {
                isAligned = true;
                spannerTool.style.display = 'none';
                gameInstr.innerHTML = `
                    <div style='margin-bottom: 20px;'>
                        <span style='font-size: 24px; color: var(--secondary); font-weight: 800; display: block;'>ALL PROBLEMS FIXED</span>
                        <span style='font-size: 14px; color: var(--white); opacity: 0.9; font-style: italic;'>(Your Team Effort + The Support)</span>
                    </div>
                `;

                
                const allNodes = document.querySelectorAll('.problem-node');
                const total = allNodes.length;
                
                // Align ALL existing nodes in a perfect row
                allNodes.forEach((node, idx) => {
                    node.classList.add('aligned');
                    node.textContent = "FIXED";
                    // Spread nodes evenly
                    const spacing = 100 / (total + 1);
                    node.style.left = `${spacing * (idx + 1)}%`;
                    node.style.top = `50%`;
                    node.style.transform = `translate(-50%, -50%)`;
                });

                // 10 — Synergy win flash
                const synergyWrap = document.getElementById('synergy-wrap');
                if (synergyWrap) {
                    synergyWrap.classList.add('win-pulse');
                    setTimeout(() => synergyWrap.classList.remove('win-pulse'), 800);
                }

                const mainMsg = document.getElementById('game-message');
                if (mainMsg) mainMsg.style.display = 'block';
            });
        }
    }



    // 6. Productivity Paradox Game Logic - SMART ENGINE
    const prodValue = document.getElementById('prod-value');
    const prodBar = document.getElementById('prod-bar');
    const prodStatus = document.getElementById('prod-status');
    const expertBtn = document.getElementById('expert-btn');
    const expertMsg = document.getElementById('expert-message');
    const leverBtns = document.querySelectorAll('.lever-btn');
    const hazardOverlay = document.getElementById('hazard-overlay');
    const hazardIcon = document.getElementById('hazard-icon');
    const hazardText = document.getElementById('hazard-text');
    
    let currentProd = 20;
    let trustScore = 60; // Hidden internal variable
    let frictionScore = 10; // Hidden internal variable
    let clicks = 0;
    
    const humanCrises = ["BURNOUT", "DEPRESSION", "ANGER", "HATE"];
    const orgCrises = ["DEEP LOSSES", "LOWEST PRODUCTIVITY", "CORRUPTION", "HIGH TURNOVER"];

    if (prodValue) {
        leverBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const type = btn.getAttribute('data-type');
                clicks++;
                
                if (type === 'traditional') {
                    // Traditional levers increase output but burn trust and increase friction
                    // Impact scales with trust - if trust is low, hours don't help much
                    const efficiency = trustScore / 100;
                    currentProd += 15 * efficiency;
                    trustScore -= 18;
                    frictionScore += 22;
                } else {
                    // Morale levers build trust and reduce friction but slow down output
                    trustScore = Math.min(100, trustScore + 6);
                    frictionScore = Math.max(0, frictionScore - 4);
                    currentProd += 3;
                }

                // ADVANCED LOGIC: Non-linear resistance
                // As you get higher, the 'Organizational Drag' grows exponentially
                const ceiling = Math.max(0, trustScore + 15);
                const drag = (frictionScore * 0.4) + (currentProd * 0.25);
                
                currentProd = currentProd - drag;
                
                // Hard 'Traditional' Cap
                if (currentProd > 65) currentProd = 65 + (Math.random() * 2);

                if (currentProd < 0) currentProd = 0;
                if (trustScore < 0) trustScore = 0;

                // Update Status Messages
                if (currentProd > 60) {
                    prodStatus.textContent = "Current State: Maximum Structural Capacity Reached";
                } else if (trustScore < 25) {
                    prodStatus.textContent = "Current State: Systemic Distrust & Burnout";
                } else if (frictionScore > 60) {
                    prodStatus.textContent = "Current State: High Internal Friction";
                } else {
                    prodStatus.textContent = "Current State: Fragile Equilibrium";
                }
                
                updateProdUI();


                if (clicks >= 5 && expertBtn.style.display === 'none') {
                    expertBtn.style.display = 'block';
                }
            });
        });

        function updateProdUI() {
            prodValue.textContent = Math.floor(currentProd);
            prodBar.style.width = `${currentProd}%`;

            // 11 — Productivity pulse red
            if (currentProd < 30) prodBar.classList.add('prod-pulse-red');
            else prodBar.classList.remove('prod-pulse-red');
            
            // Crisis progression based on Trust/Productivity balance
            if (trustScore < 35 || currentProd === 0) {
                hazardOverlay.style.display = 'block';
                hazardIcon.classList.add('hazard-pulse');
                
                // 10 — Burnout shake
                const prodWrap = document.getElementById('prod-wrap');
                if (prodWrap && !prodWrap.classList.contains('shake-red')) {
                    prodWrap.classList.add('shake-red');
                    setTimeout(() => prodWrap.classList.remove('shake-red'), 500);
                }

                if (currentProd > 0) {
                    let index = Math.floor((35 - trustScore) / 10);
                    hazardText.textContent = humanCrises[Math.min(index, humanCrises.length - 1)];
                    hazardIcon.style.color = "#ff4444";
                } else {
                    let index = Math.floor(frictionScore / 25);
                    hazardText.textContent = orgCrises[Math.min(index, orgCrises.length - 1)];
                    hazardIcon.style.color = "#ff0000";
                    hazardIcon.style.transform = "scale(1.4)";
                }
            } else {
                hazardOverlay.style.display = 'none';
                hazardIcon.classList.remove('hazard-pulse');
            }
        }

        if (expertBtn) {
            expertBtn.addEventListener('click', () => {
                currentProd = 100;
                trustScore = 100;
                frictionScore = 0;
                clicks = 0;
                updateProdUI();
                prodStatus.textContent = "State: Psychological Strategy Implemented";
                expertMsg.style.display = 'block';
                expertBtn.style.display = 'none';
            });
        }
    }

    // --- NEW UPGRADES APPENDED ---

    // 02 — Staggered hero entrance
    const heroElements = document.querySelectorAll('.hero-content h1, .hero-content p, .hero-btns');
    heroElements.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('hero-entrance');
        }, 300 + (index * 150));
    });

    // 07 — Expertise bars animation
    const expertiseObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
                    bar.style.width = bar.getAttribute('data-width');
                });
            }
        });
    }, { threshold: 0.5 });
    const expertiseSection = document.querySelector('.expertise-bars');
    if (expertiseSection) expertiseObserver.observe(expertiseSection);

    // 09 — Synergy game connection arc
    const nodes = document.querySelectorAll('.problem-node');
    const spanner = document.getElementById('spanner-tool');
    const arcSvg = document.getElementById('arc-svg');
    const arcPath = document.getElementById('connection-arc');

    nodes.forEach(node => {
        node.setAttribute('draggable', 'true');
        node.addEventListener('drag', (e) => {
            if (!e.clientX || !e.clientY || spanner.style.display === 'none') return;
            const spannerRect = spanner.getBoundingClientRect();
            const areaRect = document.getElementById('problem-area').getBoundingClientRect();
            
            arcSvg.style.display = 'block';
            const x1 = e.clientX - areaRect.left;
            const y1 = e.clientY - areaRect.top;
            const x2 = spannerRect.left + spannerRect.width/2 - areaRect.left;
            const y2 = spannerRect.top + spannerRect.height/2 - areaRect.top;
            
            arcPath.setAttribute('d', `M${x1},${y1} Q${(x1+x2)/2},${Math.min(y1,y2)-50} ${x2},${y2}`);
            arcPath.classList.add('active');
        });
        node.addEventListener('dragend', () => {
            arcPath.classList.remove('active');
        });
    });

    // 12 — Service card 3D tilt & Glare (Subtle)
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const xc = rect.width / 2;
            const yc = rect.height / 2;
            
            // Much more subtle tilt - reduced from /10 to /20
            const rotateX = (yc - y) / 20;
            const rotateY = (x - xc) / 20;
            
            // Set glare variables
            card.style.setProperty('--x', `${x}px`);
            card.style.setProperty('--y', `${y}px`);
            
            // Only apply subtle lift, no aggressive tilt
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // 14 & 20 — Service & Blog cards stagger reveal
    const staggerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const cards = entry.target.querySelectorAll('.service-card, .blog-card');
                cards.forEach((card, i) => {
                    card.style.transitionDelay = `${i * 100}ms`;
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                });
                staggerObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('#services .container, #blog .container').forEach(cont => staggerObserver.observe(cont));

    // 16 — Timeline draw-in
    const timelinePath = document.querySelector('.timeline-path');
    if (timelinePath) {
        window.addEventListener('scroll', () => {
            const section = document.getElementById('experience');
            const rect = section.getBoundingClientRect();
            const scrollPercent = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (rect.height + window.innerHeight)));
            timelinePath.style.strokeDashoffset = 2000 * (1 - scrollPercent);
        });
    }
    const dotObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('timeline-dot-pop', 'visible');
        });
    }, { threshold: 1 });
    document.querySelectorAll('.timeline-year').forEach(dot => dotObserver.observe(dot));

    // 18 — Year counter
    const expSubtitle = document.querySelector('#experience .section-header .label');
    let startedCounter = false;
    const yearObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !startedCounter) {
            startedCounter = true;
            let startYear = 2023;
            const endYear = 2026;
            const startTime = performance.now();
            function animate(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / 2000, 1);
                expSubtitle.textContent = `Since ${Math.floor(startYear + (endYear - startYear) * progress)}`;
                if (progress < 1) requestAnimationFrame(animate);
            }
            requestAnimationFrame(animate);
        }
    });
    if (expSubtitle) yearObserver.observe(expSubtitle);

    // 23 — Floating labels
    document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
        const wrap = input.parentElement;
        input.addEventListener('focus', () => wrap.classList.add('focused'));
        input.addEventListener('blur', () => {
            wrap.classList.remove('focused');
            wrap.classList.toggle('has-value', input.value !== "");
        });
    });

    // 26 — Nav indicator
    const navIndicator = document.querySelector('.nav-indicator');
    const navObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const link = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
                if (link) {
                    const rect = link.getBoundingClientRect();
                    const navRect = document.querySelector('nav').getBoundingClientRect();
                    navIndicator.style.width = `${rect.width}px`;
                    navIndicator.style.left = `${rect.left - navRect.left}px`;
                }
            }
        });
    }, { threshold: 0.5 });
    document.querySelectorAll('section[id]').forEach(s => navObs.observe(s));

    // 28 — Mobile nav stagger
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            if (navLinksContainer.classList.contains('active')) {
                document.querySelectorAll('.nav-links li').forEach((li, i) => {
                    li.style.animationDelay = `${i * 80}ms`;
                });
            }
        });
    }

    // 29 — Scroll to top & Progress Ring
    const scrollTopBtn = document.getElementById('scroll-top');
    const progressCircle = document.querySelector('.scroll-progress-circle');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrolled / totalHeight;
        
        // Update circle
        if (progressCircle) {
            const offset = 138 - (progress * 138);
            progressCircle.style.strokeDashoffset = offset;
        }
        
        scrollTopBtn.classList.toggle('visible', scrolled > 400);
    });
    scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    lucide.createIcons();

    // ============================================
    // ADVANCED SCROLL ANIMATIONS & INTERACTIVITY
    // ============================================

    // 1. Scroll Progress Bar
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress-bar';
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / scrollHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });

    // 2. Universal Fade-In on Scroll
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Randomize animation direction
                const directions = ['anim-up', 'anim-left', 'anim-scale', 'anim-rotate'];
                const randomDir = directions[Math.floor(Math.random() * directions.length)];
                if (!entry.target.classList.contains('no-random')) {
                    entry.target.classList.add(randomDir);
                }
            }
        });
    }, { 
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Apply fade-in to key elements
    document.querySelectorAll(
        '.service-card, .timeline-item, .blog-card, .mission-text, ' +
        '.section-header h2, .section-header p, ' +
        '.partner-item, .methodology-box, h1, h2, h3, p'
    ).forEach(el => {
        el.classList.add('fade-in');
        fadeObserver.observe(el);
    });

    // 3. Parallax Effect
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    window.addEventListener('scroll', () => {
        parallaxElements.forEach(el => {
            const speed = el.getAttribute('data-parallax') || 0.5;
            const yPos = window.scrollY * speed;
            el.style.transform = `translateY(${yPos}px)`;
        });
    });

    // 4. Depth Effect on Hero
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            const maxScroll = hero.offsetHeight;
            const progress = Math.min(scrolled / maxScroll, 1);
            hero.style.opacity = Math.max(0.3, 1 - progress * 0.7);
            hero.style.transform = `scale(${1 - progress * 0.05})`;
        });
    }

    // 5. Staggered Item Animation
    const staggerContainers = document.querySelectorAll('.stagger-container');
    const staggerObserver2 = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.stagger-item').forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('visible');
                    }, index * 100);
                });
                staggerObserver2.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    staggerContainers.forEach(container => staggerObserver2.observe(container));

    // 6. Number Counter Animation
    function animateCounter(element, target, duration = 2000) {
        let current = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current) + (element.dataset.unit || '');
        }, 16);
    }

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.counted) {
                const target = parseInt(entry.target.textContent) || 0;
                entry.target.dataset.counted = 'true';
                animateCounter(entry.target, target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

    // 7. Text Reveal Animation (Letter by Letter)
    function revealText(element) {
        const text = element.textContent;
        element.innerHTML = '';
        let delay = 0;

        text.split('').forEach((char, index) => {
            const span = document.createElement('span');
            span.textContent = char;
            span.style.animationDelay = `${delay}s`;
            span.className = 'letter-bounce';
            element.appendChild(span);
            delay += 0.05;
        });
    }

    const textRevealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.revealed) {
                entry.target.dataset.revealed = 'true';
                revealText(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.text-reveal').forEach(el => textRevealObserver.observe(el));

    // 8. Line Draw Animation
    const lineElements = document.querySelectorAll('.line-draw');
    const lineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                lineObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    lineElements.forEach(el => lineObserver.observe(el));

    // 9. Expand Line Animation
    const expandLineElements = document.querySelectorAll('.expand-line');
    const expandObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                expandObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    expandLineElements.forEach(el => expandObserver.observe(el));

    // 10. Magnetic Button Effect
    document.querySelectorAll('.magnetic-btn').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            const distance = Math.sqrt(x * x + y * y);
            
            if (distance < 100) {
                const moveX = (x / distance) * 20;
                const moveY = (y / distance) * 20;
                btn.style.transform = `translate(${moveX}px, ${moveY}px)`;
            }
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
        });
    });

    // 11. Word Pop Animation
    function addWordPopAnimation(selector) {
        document.querySelectorAll(selector).forEach(element => {
            const text = element.textContent;
            element.innerHTML = text.split(' ').map((word, index) => 
                `<span class="word-pop" style="animation-delay: ${index * 0.1}s">${word}&nbsp;</span>`
            ).join('');
        });
    }

    const wordPopObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.wordsAnimated) {
                entry.target.dataset.wordsAnimated = 'true';
                addWordPopAnimation(`.word-pop-${entry.target.className}`);
            }
        });
    }, { threshold: 0.5 });

    // 12. Blur Reveal on Scroll
    const blurElements = document.querySelectorAll('.blur-reveal');
    const blurObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                blurObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    blurElements.forEach(el => blurObserver.observe(el));

    // 13. Rotate In Animation
    const rotateElements = document.querySelectorAll('.rotate-in');
    const rotateObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                rotateObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    rotateElements.forEach(el => rotateObserver.observe(el));

    // 14. Slide and Fade Animation
    const slideElements = document.querySelectorAll('.slide-fade');
    const slideObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                slideObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    slideElements.forEach(el => slideObserver.observe(el));

    // 15. Skew Reveal Animation
    const skewElements = document.querySelectorAll('.skew-reveal');
    const skewObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                skewObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    skewElements.forEach(el => skewObserver.observe(el));

    // 16. Section Entrance Animation
    const sectionElements = document.querySelectorAll('.section-entrance');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                sectionObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    sectionElements.forEach(el => sectionObserver.observe(el));

    // 17. Mouse Tracking for 3D Tilt (Removed - was causing readability issues)
    // This effect has been disabled to maintain text readability

    // 18. Morph Shape Animation - Background element
    const morphShapes = document.querySelectorAll('.morph-shape');
    if (morphShapes.length === 0) {
        const morphBg = document.createElement('div');
        morphBg.className = 'morph-shape';
        morphBg.style.cssText = `
            position: fixed;
            width: 400px;
            height: 400px;
            background: linear-gradient(135deg, rgba(253, 185, 19, 0.1), rgba(0, 107, 63, 0.1));
            top: -100px;
            right: -100px;
            z-index: -1;
            border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
            pointer-events: none;
        `;
        document.body.appendChild(morphBg);
    }

    // 19. Scroll-based Element Scale
    const scrollElements = document.querySelectorAll('[data-scroll-scale]');
    window.addEventListener('scroll', () => {
        scrollElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const scrollPercent = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
            const scale = 0.8 + (scrollPercent * 0.2);
            el.style.transform = `scale(${Math.max(0.8, Math.min(1, scale))})`;
        });
    });

    // 20. Floating Animation Variants
    document.querySelectorAll('.float').forEach((el, index) => {
        el.style.animationDelay = `${index * 0.5}s`;
    });

    // 21. Add Scroll Animation Classes to Service Cards
    document.querySelectorAll('.service-card').forEach((card, index) => {
        card.classList.add('hover-lift');
        card.style.transitionDelay = `${index * 50}ms`;
    });

    // 22. Highlight Pulse Effect
    document.querySelectorAll('.highlight-pulse').forEach(el => {
        el.style.animation = `highlightPulse ${2 + Math.random() * 2}s ease-in-out infinite`;
    });

    // 23. Blog Image Hover Effect
    document.querySelectorAll('.blog-card img').forEach(img => {
        img.parentElement.addEventListener('mouseenter', () => {
            img.style.transform = 'scale(1.1) rotate(2deg)';
            img.style.filter = 'brightness(1.1)';
        });
        img.parentElement.addEventListener('mouseleave', () => {
            img.style.transform = 'scale(1) rotate(0deg)';
            img.style.filter = 'brightness(1)';
        });
    });

    // 24. Dynamic Background on Scroll
    let scrollDepth = 0;
    window.addEventListener('scroll', () => {
        scrollDepth = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
        const hue = 0 + (scrollDepth * 60);
        document.body.style.setProperty('--scroll-hue', hue);
    });

    // 25. Cursor Trail Effect (Optional Enhancement)
    const trail = [];
    const trailLength = 20;
    
    document.addEventListener('mousemove', (e) => {
        const trailElement = document.createElement('div');
        trailElement.style.cssText = `
            position: fixed;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            width: 10px;
            height: 10px;
            background: linear-gradient(135deg, var(--secondary), var(--primary));
            border-radius: 50%;
            pointer-events: none;
            z-index: 1;
            opacity: 0.6;
            transition: opacity 0.5s ease, transform 0.5s ease;
        `;
        
        trail.push(trailElement);
        if (trail.length > trailLength) {
            const old = trail.shift();
            old.style.opacity = '0';
            setTimeout(() => old.remove(), 500);
        } else {
            document.body.appendChild(trailElement);
        }
    });

    // 26. Enhanced Scroll to Anchor with Animation
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                target.classList.add('glow-pulse');
                setTimeout(() => {
                    target.classList.remove('glow-pulse');
                }, 2000);
            }
        });
    });

    // 27. Loading Animation for Page
    window.addEventListener('load', () => {
        document.body.classList.add('page-loaded');
        document.querySelectorAll('.fade-in').forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('visible');
            }, index * 50);
        });
    });

    // 28. Intersection Observer for Performance
    const perfObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.willChange = 'transform, opacity';
            } else {
                entry.target.style.willChange = 'auto';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('[data-animate]').forEach(el => perfObserver.observe(el));

    console.log('🎨 Advanced animations loaded! Enjoy the interactive experience.');
});


