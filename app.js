// Project data with detailed descriptions and live links
const projectData = {
    cms: {
        title: "CMS + Website Builder",
        category: "Full-Stack",
        details: [
            "Built a dynamic CMS backend with Node.js, Express, Prisma & PostgreSQL supporting flexible page/section/item structures.",
            "Designed a drag-and-drop website builder for non-tech users to create/update pages without coding.",
            "Implemented RBAC with multi-step workflows (Initiator → PMO → Designer → Publisher) including audit trails & logs.",
            "Integrated Toast & Aloha POS APIs into the CMS for seamless restaurant menu & order sync.",
            "Created a GraphQL API layer for reusable, structured content delivery across web & mobile clients."
        ],
        tech: ["Node.js", "Express", "Prisma", "PostgreSQL", "GraphQL", "Toast API", "Aloha POS"],
        liveLink: null
    },
    rebookit: {
        title: "Rebookit (OLX Platform)",
        category: "Marketplace",
        details: [
            "Designed scalable frontend architecture with optimized rendering for heavy ad listings.",
            "Built dynamic ad management module including approval, categorization & moderation workflows.",
            "Implemented real-time notifications for buyers/sellers (chat, updates, status changes).",
            "Designed end-to-end production flow from ad posting → payment → visibility → expiry/renewal.",
            "Optimized PostgreSQL queries & caching for high-traffic load handling."
        ],
        tech: ["React", "Node.js", "PostgreSQL", "Redis", "WebSockets"],
        liveLink: "https://rebookit.club/"
    },
    iot: {
        title: "Tire Production Simulator (Toyo Tires)",
        category: "IoT",
        details: [
            "Built a digital twin of the production line using BaSyx AAS for all SKUs, sensors & actuators.",
            "Designed realistic sensor data generators with gradual variations for Grafana visualization.",
            "Integrated Node-RED flows for process automation & PLC control simulation.",
            "Enabled MQTT-based communication for real-time sensor/actuator updates.",
            "Created Grafana dashboards for production KPIs, anomaly detection & machine status monitoring."
        ],
        tech: ["BaSyx", "Node-RED", "MQTT", "Grafana", "Digital Twin", "IoT"],
        liveLink: null
    },
    roadside: {
        title: "Roadside Assistance Platform",
        category: "Mobile",
        details: [
            "Developed a PaaS-based system for emergency bookings (towing, repair, ambulance).",
            "Integrated location-based services for nearby service provider auto-assignment.",
            "Designed multi-role dashboard (drivers, service providers, customers, admin).",
            "Implemented real-time booking workflows with status updates & notifications.",
            "Scaled platform to support multiple African regions with modular APIs."
        ],
        tech: ["React Native", "Express.js", "MongoDB", "GPS APIs", "Real-time tracking"],
        liveLink: "https://www.led360tech.com/"
    },
    frequency: {
        title: "Frequency Event Platform",
        category: "Web3",
        details: [
            "Built event management workflows (planning, budgeting, ticketing) from scratch.",
            "Integrated NFT-based ticketing & crypto payments for secure, traceable entry.",
            "Designed role-based dashboards for organizers, vendors & attendees.",
            "Automated budgeting & expense tracking linked to ticket sales.",
            "Created decentralized event history ledger for transparent audits."
        ],
        tech: ["Next.js", "Blockchain", "NFT", "Smart Contracts", "Crypto Payments"],
        liveLink: null
    },
    cpass: {
        title: "CPass",
        category: "Communication",
        details: [
            "Integrated multi-channel broadcast engine (VoIP, PSTN, WhatsApp, SMS, email).",
            "Built Asterisk PBX-based SIP ↔ PSTN connector for call campaigns.",
            "Used Meta WhatsApp API for bulk verified messaging.",
            "Designed campaign management system with scheduling, analytics & retries.",
            "Optimized multi-protocol communication flows ensuring minimal packet loss."
        ],
        tech: ["Asterisk", "WebRTC", "Meta WhatsApp API", "VoIP", "SIP/PSTN"],
        liveLink: null
    },
    lims: {
        title: "Delhi Jal Board LIMS",
        category: "Government",
        details: [
            "Digitized lab test workflows (sample collection → test → approval → report).",
            "Built status update system with real-time notifications for officials & labs.",
            "Created role-specific dashboards for lab staff, supervisors & auditors.",
            "Implemented end-to-end report traceability with logs & approvals.",
            "Integrated water quality parameters & compliance checks into system."
        ],
        tech: ["MERN Stack", "Government APIs", "Role-based Access", "Workflow Management"],
        liveLink: null
    },
    media: {
        title: "All Media at One Place",
        category: "Integration",
        details: [
            "Built unified dashboard integrating Facebook, Instagram, YouTube, WhatsApp APIs.",
            "Created cross-platform content publishing system (one-click post everywhere).",
            "Designed analytics engine to compare reach, engagement & growth across platforms.",
            "Automated YouTube & Meta API workflows for content scheduling.",
            "Enabled multi-channel notifications & ad tracking in one place."
        ],
        tech: ["React", "Facebook API", "Instagram API", "YouTube API", "WhatsApp API"],
        liveLink: null
    }
};

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing portfolio...');
    
    // Cursor Glow Effect
    const cursorGlow = document.querySelector('.cursor-glow');
    let mouseX = 0;
    let mouseY = 0;
    let glowX = 0;
    let glowY = 0;

    // Update mouse position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Smooth cursor glow animation
    function animateGlow() {
        glowX += (mouseX - glowX) * 0.15;
        glowY += (mouseY - glowY) * 0.15;
        
        if (cursorGlow) {
            cursorGlow.style.left = glowX + 'px';
            cursorGlow.style.top = glowY + 'px';
        }
        
        requestAnimationFrame(animateGlow);
    }
    animateGlow();

    // Typing effect for hero name
    const heroName = document.querySelector('.hero-name');
    if (heroName) {
        const originalText = heroName.textContent;
        heroName.textContent = '';
        
        let i = 0;
        function typeWriter() {
            if (i < originalText.length) {
                heroName.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        
        // Start typing effect after a short delay
        setTimeout(typeWriter, 500);
    }

    // Modal functionality
    const modal = document.getElementById('projectModal');
    if (!modal) {
        console.error('Modal not found');
        return;
    }

    const modalBackdrop = modal.querySelector('.modal-backdrop');
    const modalClose = modal.querySelector('.modal-close');
    const modalTitle = modal.querySelector('.modal-title');
    const modalCategory = modal.querySelector('.project-category-modal');
    const modalDetailsList = modal.querySelector('.project-details-list');
    const modalTechStack = modal.querySelector('.project-tech-stack');
    const modalLinkContainer = modal.querySelector('.project-link-container');

    // Function to open modal
    function openProjectModal(projectKey) {
        console.log('Opening modal for project:', projectKey);
        const project = projectData[projectKey];
        if (!project) {
            console.error('Project not found:', projectKey);
            return;
        }

        // Set modal content
        modalTitle.textContent = project.title;
        modalCategory.textContent = project.category;

        // Clear and populate details list
        modalDetailsList.innerHTML = '';
        project.details.forEach(detail => {
            const detailItem = document.createElement('div');
            detailItem.className = 'project-detail-item';
            detailItem.textContent = detail;
            modalDetailsList.appendChild(detailItem);
        });

        // Clear and populate tech stack
        modalTechStack.innerHTML = '<h4 class="tech-stack-title">Tech Stack</h4><div class="tech-tags"></div>';
        const techTagsContainer = modalTechStack.querySelector('.tech-tags');
        project.tech.forEach(tech => {
            const techTag = document.createElement('span');
            techTag.className = 'tech-tag';
            techTag.textContent = tech;
            techTagsContainer.appendChild(techTag);
        });

        // Clear and populate live link
        modalLinkContainer.innerHTML = '';
        if (project.liveLink) {
            const liveLink = document.createElement('a');
            liveLink.href = project.liveLink;
            liveLink.target = '_blank';
            liveLink.className = 'project-live-link';
            liveLink.innerHTML = '<span>🚀</span> View Live Project';
            modalLinkContainer.appendChild(liveLink);
        }

        // Show modal
        modal.classList.remove('hidden');
        // Force reflow
        modal.offsetHeight;
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);

        // Prevent body scroll
        document.body.style.overflow = 'hidden';
        console.log('Modal opened successfully');
    }

    // Function to close modal
    function closeProjectModal() {
        console.log('Closing modal');
        modal.classList.remove('active');
        setTimeout(() => {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
        }, 300);
    }

    // Event listeners for modal
    if (modalClose) {
        modalClose.addEventListener('click', closeProjectModal);
    }
    
    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', closeProjectModal);
    }
    
    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeProjectModal();
        }
    });

    // Project card click handlers
    const projectCards = document.querySelectorAll('.project-card[data-project]');
    console.log('Found project cards:', projectCards.length);
    
    projectCards.forEach((card, index) => {
        const projectKey = card.getAttribute('data-project');
        console.log(`Setting up card ${index}:`, projectKey);
        
        if (projectKey && projectData[projectKey]) {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Project card clicked:', projectKey);
                openProjectModal(projectKey);
            });
            
            // Add cursor pointer
            card.style.cursor = 'pointer';
        } else {
            console.warn('Invalid project key or data:', projectKey);
        }
    });

    // Enhanced hover effects for contact items
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(8px) scale(1.05)';
            this.style.color = '#00fff7';
            this.style.textShadow = '0 0 15px rgba(0, 255, 247, 0.8)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1)';
            this.style.color = '#ffffff';
            this.style.textShadow = 'none';
        });
    });

    // Enhanced project card hover effects
    projectCards.forEach((card, index) => {
        // Add floating animation with random delays
        const delay = Math.random() * 2;
        const duration = 4 + Math.random() * 2;
        card.style.animationDelay = `${delay}s`;
        card.style.animationDuration = `${duration}s`;
        
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.03)';
            this.style.boxShadow = '0 20px 40px rgba(0, 255, 247, 0.3)';
            
            // Add glow to project title
            const title = this.querySelector('.project-title');
            if (title) {
                title.style.textShadow = '0 0 20px rgba(0, 255, 247, 0.8)';
            }
            
            // Enhance category glow
            const category = this.querySelector('.project-category');
            if (category) {
                category.style.boxShadow = '0 0 15px rgba(138, 43, 226, 0.6)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.3)';
            
            // Reset title glow
            const title = this.querySelector('.project-title');
            if (title) {
                title.style.textShadow = '0 0 8px rgba(0, 255, 247, 0.3)';
            }
            
            // Reset category glow
            const category = this.querySelector('.project-category');
            if (category) {
                category.style.boxShadow = 'none';
            }
        });
    });

    // Enhanced skill tag hover effects
    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach((tag, index) => {
        // Stagger animation delays
        tag.style.animationDelay = `${index * 0.1}s`;
        
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px) scale(1.1)';
            this.style.boxShadow = '0 12px 25px rgba(0, 255, 247, 0.5)';
            this.style.background = 'linear-gradient(45deg, rgba(0, 255, 247, 0.3), rgba(138, 43, 226, 0.3))';
            this.style.borderColor = '#00fff7';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 0 8px rgba(0, 255, 247, 0.2)';
            this.style.background = 'linear-gradient(45deg, rgba(0, 255, 247, 0.1), rgba(138, 43, 226, 0.1))';
            this.style.borderColor = '#00fff7';
        });
    });

    // Enhanced experience item hover effects
    const experienceItems = document.querySelectorAll('.experience-item');
    experienceItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
            this.style.boxShadow = '0 15px 35px rgba(138, 43, 226, 0.4)';
            this.style.borderColor = '#8a2be2';
            
            // Enhance title glow
            const title = this.querySelector('.exp-title');
            if (title) {
                title.style.textShadow = '0 0 15px rgba(0, 255, 247, 0.8)';
            }
            
            // Animate responsibility items
            const responsibilities = this.querySelectorAll('.exp-responsibilities li');
            responsibilities.forEach((li, index) => {
                setTimeout(() => {
                    li.style.color = '#ffffff';
                    li.style.transform = 'translateX(5px)';
                }, index * 50);
            });
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = 'none';
            this.style.borderColor = 'rgba(138, 43, 226, 0.3)';
            
            // Reset title glow
            const title = this.querySelector('.exp-title');
            if (title) {
                title.style.textShadow = 'none';
            }
            
            // Reset responsibility items
            const responsibilities = this.querySelectorAll('.exp-responsibilities li');
            responsibilities.forEach(li => {
                li.style.color = '#cccccc';
                li.style.transform = 'translateX(0)';
            });
        });
    });

    // Social link hover effects
    const socialLinks = document.querySelectorAll('.social-link');
    console.log('Found social links:', socialLinks.length);
    
    socialLinks.forEach((link, index) => {
        console.log(`Social link ${index}:`, link.href);
        
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.15)';
            this.style.boxShadow = '0 10px 25px rgba(0, 255, 247, 0.5)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 4px 15px rgba(0, 255, 247, 0.2)';
        });
        
        // Ensure links work
        link.addEventListener('click', function(e) {
            console.log('Social link clicked:', this.href);
            // Let the default behavior handle the navigation
        });
    });

    // Section title hover effects
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles.forEach(title => {
        title.addEventListener('mouseenter', function() {
            this.style.textShadow = '0 0 30px rgba(0, 255, 247, 0.8), 0 0 50px rgba(0, 255, 247, 0.6)';
            this.style.transform = 'scale(1.08)';
        });
        
        title.addEventListener('mouseleave', function() {
            this.style.textShadow = '0 0 15px rgba(0, 255, 247, 0.5)';
            this.style.transform = 'scale(1)';
        });
    });

    // Subtitle hover effects
    const sectionSubtitles = document.querySelectorAll('.section-subtitle');
    sectionSubtitles.forEach(subtitle => {
        subtitle.addEventListener('mouseenter', function() {
            this.style.textShadow = '0 0 20px rgba(0, 255, 247, 0.8)';
            this.style.transform = 'translateX(5px)';
        });
        
        subtitle.addEventListener('mouseleave', function() {
            this.style.textShadow = '0 0 10px rgba(0, 255, 247, 0.5)';
            this.style.transform = 'translateX(0)';
        });
    });

    // Add subtle mouse movement effect to hero content
    const headerContent = document.querySelector('.header-content');
    document.addEventListener('mousemove', (e) => {
        if (headerContent && window.innerWidth > 768) {
            const x = (e.clientX / window.innerWidth - 0.5) * 10;
            const y = (e.clientY / window.innerHeight - 0.5) * 10;
            headerContent.style.transform = `translate(${x}px, ${y}px)`;
        }
    });

    // Add click effects to interactive elements (excluding social links and project cards)
    const interactiveElements = document.querySelectorAll('.skill-tag, .experience-item, .contact-item');
    interactiveElements.forEach(element => {
        element.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('div');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(0, 255, 247, 0.6)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.pointerEvents = 'none';
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = (rect.width / 2 - size / 2) + 'px';
            ripple.style.top = (rect.height / 2 - size / 2) + 'px';
            
            this.style.position = 'relative';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-8px); }
        }
        
        .project-card {
            animation: float 4s ease-in-out infinite;
        }
    `;
    document.head.appendChild(style);

    // Initialize education and achievement hover effects
    const educationItems = document.querySelectorAll('.education-item');
    const achievementItems = document.querySelectorAll('.achievement-item');
    
    educationItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.color = '#00d4ff';
            this.style.transform = 'translateX(8px)';
            this.style.textShadow = '0 0 10px rgba(0, 212, 255, 0.6)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.color = '#cccccc';
            this.style.transform = 'translateX(0)';
            this.style.textShadow = 'none';
        });
    });
    
    achievementItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.color = '#00fff7';
            this.style.transform = 'translateX(8px)';
            this.style.textShadow = '0 0 10px rgba(0, 255, 247, 0.6)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.color = '#8a2be2';
            this.style.transform = 'translateX(0)';
            this.style.textShadow = 'none';
        });
    });

    // Add smooth transitions to all interactive elements
    const allInteractiveElements = document.querySelectorAll(`
        .contact-item,
        .project-card,
        .skill-tag,
        .experience-item,
        .education-item,
        .achievement-item,
        .section-title,
        .section-subtitle,
        .social-link
    `);
    
    allInteractiveElements.forEach(element => {
        element.style.transition = 'all 0.3s ease';
    });

    // Add dynamic background color changes based on mouse position
    document.addEventListener('mousemove', (e) => {
        if (window.innerWidth > 768) {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            const hue1 = Math.floor(180 + (x * 60));
            const hue2 = Math.floor(240 + (y * 60));
            
            document.body.style.background = `linear-gradient(135deg, 
                hsl(${hue1}, 70%, 5%) 0%, 
                hsl(${hue2}, 60%, 8%) 50%, 
                hsl(220, 70%, 10%) 100%)`;
        }
    });

    // Intersection Observer for mobile animations
    if (window.innerWidth <= 768) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    
                    // Stagger animations for child elements
                    const childElements = entry.target.querySelectorAll('.skill-tag, .project-card, .experience-item');
                    childElements.forEach((child, index) => {
                        setTimeout(() => {
                            child.style.opacity = '1';
                            child.style.transform = 'translateY(0)';
                        }, index * 100);
                    });
                }
            });
        }, observerOptions);

        const sections = document.querySelectorAll('.experience-section, .projects-section, .skills-section, .footer-section');
        sections.forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(30px)';
            section.style.transition = 'all 0.6s ease-out';
            observer.observe(section);
        });
    }

    console.log('🚀 Portfolio initialized successfully with enhanced neon effects and project modals!');
    console.log('Project data loaded:', Object.keys(projectData));
    console.log('Modal element found:', !!modal);
});