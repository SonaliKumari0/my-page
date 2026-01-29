// ============================= PORTFOLIO ENHANCED JAVASCRIPT ============================= //

document.addEventListener("DOMContentLoaded", function () {
    console.log("🚀 Enhanced Portfolio Loaded!");

    // ============================= THEME TOGGLE ============================= //
    const themeToggle = document.querySelector(".theme-toggle");
    const body = document.body;
    
    // Load saved theme
    const savedTheme = localStorage.getItem("theme") || "dark";
    body.setAttribute("data-theme", savedTheme);
    
    if (themeToggle) {
        themeToggle.addEventListener("click", function() {
            const currentTheme = body.getAttribute("data-theme");
            const newTheme = currentTheme === "dark" ? "light" : "dark";
            
            body.setAttribute("data-theme", newTheme);
            localStorage.setItem("theme", newTheme);
            
            // Add rotation animation
            this.style.transform = "rotate(360deg)";
            setTimeout(() => {
                this.style.transform = "rotate(0deg)";
            }, 400);
        });
    }

    // ============================= TAB NAVIGATION ============================= //
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    if (tabButtons.length > 0 && tabContents.length > 0) {
        tabButtons.forEach((button) => {
            button.addEventListener("click", function () {
                // Remove 'active' class
                tabButtons.forEach(btn => btn.classList.remove("active"));
                tabContents.forEach(content => content.classList.remove("active"));
                
                // Add 'active' class
                this.classList.add("active");
                const targetTab = this.getAttribute("data-tab");
                const targetContent = document.getElementById(targetTab);
                
                if (targetContent) {
                    targetContent.classList.add("active");
                    
                    // Smooth scroll on mobile
                    if (window.innerWidth <= 768) {
                        setTimeout(() => {
                            targetContent.scrollIntoView({ 
                                behavior: "smooth", 
                                block: "start" 
                            });
                        }, 100);
                    }
                    
                    // Trigger animations
                    triggerContentAnimations(targetContent);
                }
            });
        });
    }

    // ============================= 3D TILT EFFECT ON PROJECT CARDS ============================= //
    const projectCards = document.querySelectorAll(".project-card[data-tilt]");
    
    projectCards.forEach(card => {
        card.addEventListener("mousemove", function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px)`;
        });
        
        card.addEventListener("mouseleave", function() {
            card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";
        });
    });

    // ============================= 3D TILT EFFECT ON SKILL BADGES ============================= //
    const skillBadges = document.querySelectorAll(".skill-badge");
    
    skillBadges.forEach(badge => {
        badge.addEventListener("mousemove", function(e) {
            const rect = badge.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 5;
            const rotateY = (centerX - x) / 5;
            
            badge.style.transform = `perspective(500px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        badge.addEventListener("mouseleave", function() {
            badge.style.transform = "perspective(500px) rotateX(0) rotateY(0) translateY(0)";
        });
    });

    // ============================= INTERSECTION OBSERVER - SCROLL ANIMATIONS ============================= //
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                
                // Add stagger effect for children
                const children = entry.target.querySelectorAll(".skill-badge, .project-card, .certificate-card");
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.style.opacity = "1";
                        child.style.transform = "translateY(0)";
                    }, index * 100);
                });
            }
        });
    }, observerOptions);

    // Observe sections
    const sections = document.querySelectorAll(".content-card");
    sections.forEach(section => {
        section.style.opacity = "0";
        section.style.transform = "translateY(50px)";
        section.style.transition = "opacity 0.8s ease, transform 0.8s ease";
        observer.observe(section);
    });

    // Observe timeline items
    const timelineItems = document.querySelectorAll(".timeline-item");
    timelineItems.forEach((item, index) => {
        item.style.opacity = "0";
        item.style.transform = "translateX(-50px)";
        item.style.transition = `opacity 0.6s ease ${index * 0.2}s, transform 0.6s ease ${index * 0.2}s`;
        observer.observe(item);
    });

    // Observe certificates
    const certificateCards = document.querySelectorAll(".certificate-card");
    certificateCards.forEach((card, index) => {
        card.style.opacity = "0";
        card.style.transform = "scale(0.8)";
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // ============================= STAT COUNTER ANIMATION ============================= //
    const statNumbers = document.querySelectorAll(".stat-number");
    let hasAnimated = false;

    const animateStats = () => {
        if (hasAnimated) return;
        
        statNumbers.forEach(stat => {
            const text = stat.textContent;
            const hasPlus = text.includes('+');
            const target = parseInt(text.replace('+', ''));
            let current = 0;
            const increment = target / 60;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = target + (hasPlus ? '+' : '');
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current) + (hasPlus ? '+' : '');
                }
            }, 25);
        });
        
        hasAnimated = true;
    };

    const aboutSection = document.getElementById("about");
    if (aboutSection) {
        const statObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                }
            });
        }, { threshold: 0.3 });
        
        statObserver.observe(aboutSection);
    }

    // ============================= TYPING EFFECT ============================= //
    const typingElements = document.querySelectorAll(".typing-effect");
    
    typingElements.forEach(element => {
        const text = element.textContent;
        element.textContent = "";
        let index = 0;
        
        const typeWriter = () => {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                index++;
                setTimeout(typeWriter, 100);
            }
        };
        
        setTimeout(typeWriter, 1000);
    });

    // ============================= SMOOTH SCROLL ============================= //
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const href = this.getAttribute("href");
            if (href === "#") {
                e.preventDefault();
                return;
            }
            
            const targetSection = document.querySelector(href);
            if (targetSection) {
                e.preventDefault();
                targetSection.scrollIntoView({ 
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // ============================= CURSOR TRAIL EFFECT ============================= //
    const cursorTrail = [];
    const trailLength = 10;
    
    // Create trail elements
    for (let i = 0; i < trailLength; i++) {
        const trail = document.createElement("div");
        trail.className = "cursor-trail";
        trail.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: radial-gradient(circle, #2F5F8A, transparent);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            opacity: ${1 - (i / trailLength)};
            transition: all 0.3s ease;
        `;
        document.body.appendChild(trail);
        cursorTrail.push(trail);
    }
    
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function updateTrail() {
        cursorTrail.forEach((trail, index) => {
            setTimeout(() => {
                trail.style.left = mouseX - 4 + "px";
                trail.style.top = mouseY - 4 + "px";
            }, index * 30);
        });
        requestAnimationFrame(updateTrail);
    }
    
    updateTrail();

    // ============================= PARALLAX SCROLL EFFECT ============================= //
    window.addEventListener("scroll", () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll(".floating-avatar, .floating-laptop");
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    // ============================= TECH TAG INTERACTIONS ============================= //
    const techTags = document.querySelectorAll(".tech-tag, .tech-badge-mini");
    
    techTags.forEach(tag => {
        tag.addEventListener("mouseenter", function() {
            this.style.transform = "scale(1.15) rotate(5deg)";
        });
        
        tag.addEventListener("mouseleave", function() {
            this.style.transform = "scale(1) rotate(0deg)";
        });
    });

    // ============================= CERTIFICATE CARD FLIP EFFECT ============================= //
    certificateCards.forEach(card => {
        card.addEventListener("click", function() {
            this.style.transform = "rotateY(360deg) scale(1.05)";
            setTimeout(() => {
                this.style.transform = "rotateY(0deg) scale(1)";
            }, 600);
        });
    });

    // ============================= SOCIAL BUTTON RIPPLE EFFECT ============================= //
    const socialButtons = document.querySelectorAll(".social-btn-3d");
    
    socialButtons.forEach(button => {
        button.addEventListener("click", function(e) {
            const ripple = document.createElement("span");
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: radial-gradient(circle, rgba(255, 255, 255, 0.5), transparent);
                border-radius: 50%;
                pointer-events: none;
                animation: ripple-effect 0.6s ease-out;
            `;
            
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Add ripple animation
    const style = document.createElement("style");
    style.textContent = `
        @keyframes ripple-effect {
            from {
                transform: scale(0);
                opacity: 1;
            }
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // ============================= DYNAMIC YEAR UPDATE ============================= //
    const footerYear = document.querySelector(".portfolio-footer p");
    if (footerYear && footerYear.textContent.includes("2025")) {
        const currentYear = new Date().getFullYear();
        footerYear.textContent = footerYear.textContent.replace("2025", currentYear);
    }

    // ============================= KEYBOARD NAVIGATION ============================= //
    document.addEventListener("keydown", function(e) {
        if (document.activeElement.classList.contains("tab-btn")) {
            const currentIndex = Array.from(tabButtons).indexOf(document.activeElement);
            
            if (e.key === "ArrowRight" && currentIndex < tabButtons.length - 1) {
                e.preventDefault();
                tabButtons[currentIndex + 1].focus();
                tabButtons[currentIndex + 1].click();
            } else if (e.key === "ArrowLeft" && currentIndex > 0) {
                e.preventDefault();
                tabButtons[currentIndex - 1].focus();
                tabButtons[currentIndex - 1].click();
            }
        }
    });

    // ============================= MOBILE NAVIGATION - FIXED (ALWAYS VISIBLE) ============================= //
    // Navigation stays visible at all times - removed problematic auto-hide behavior
    const tabsNavigation = document.querySelector(".tabs-navigation");
    if (tabsNavigation) {
        // Ensure navigation is always visible and properly positioned
        tabsNavigation.style.transform = "translateY(0)";
        tabsNavigation.style.opacity = "1";
        tabsNavigation.style.position = "sticky";
        tabsNavigation.style.top = "0";
        tabsNavigation.style.zIndex = "100";
    }

    // ============================= PERFORMANCE OPTIMIZATION ============================= //
    // Lazy load images
    const images = document.querySelectorAll("img[data-src]");
    if ("IntersectionObserver" in window && images.length > 0) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute("data-src");
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }

    // ============================= TRIGGER ANIMATIONS HELPER ============================= //
    function triggerContentAnimations(content) {
        const animatedElements = content.querySelectorAll(
            ".skill-badge, .project-card, .timeline-item, .certificate-card, .stat-item"
        );
        
        animatedElements.forEach((element, index) => {
            element.style.opacity = "0";
            element.style.transform = "translateY(30px)";
            
            setTimeout(() => {
                element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
                element.style.opacity = "1";
                element.style.transform = "translateY(0)";
            }, index * 50);
        });
    }

    // ============================= LOADING COMPLETE ============================= //
    setTimeout(() => {
        document.body.classList.add("loaded");
        console.log("✨ All animations initialized!");
    }, 100);

    // ============================= GLITCH TEXT EFFECT ACTIVATION ============================= //
    const glitchText = document.querySelector(".glitch-text");
    if (glitchText) {
        glitchText.addEventListener("mouseenter", function() {
            this.setAttribute("data-text", this.textContent);
        });
    }

    console.log("🎉 Portfolio fully enhanced and ready!");
});

// Counter Animation for Stats
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const hasPlus = counter.textContent.includes('+');
        let count = 0;
        
        const speed = target > 10 ? 100 : 200; // Faster for smaller numbers
        
        const updateCount = () => {
            const increment = target / 20; // Divide into 20 steps
            
            if (count < target) {
                count += increment;
                counter.textContent = Math.ceil(count) + (hasPlus ? '+' : '');
                setTimeout(updateCount, speed);
            } else {
                counter.textContent = target + (hasPlus ? '+' : '');
            }
        };
        
        updateCount();
    });
}

// Trigger animation when About section is active
document.addEventListener('DOMContentLoaded', () => {
    // Initial animation
    setTimeout(animateCounters, 80);
    
    // Re-animate when clicking About tab
    const aboutTab = document.querySelector('[data-tab="about"]');
    let animated = false;
    
    if (aboutTab) {
        aboutTab.addEventListener('click', () => {
            if (!animated) {
                setTimeout(() => {
                    // Reset counters
                    document.querySelectorAll('.stat-number').forEach(counter => {
                        const hasPlus = counter.textContent.includes('+');
                        counter.textContent = '0' + (hasPlus ? '+' : '');
                    });
                    animateCounters();
                    animated = true;
                }, 300);
            }
        });
    }
});