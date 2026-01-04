class MyNavbar extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.handleScroll = this.handleScroll.bind(this);
    }

    connectedCallback() {
        this.render();
        this.setupNavbar();
        window.addEventListener('scroll', this.handleScroll);
    }

    disconnectedCallback() {
        window.removeEventListener('scroll', this.handleScroll);
    }

    render() {
        this.shadowRoot.innerHTML = `
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
        <style>
            :host {
                display: block;
                --nav-red: #E50914;
                --nav-bg-dark: #141414;
                --nav-text-gray: #e5e5e5;
                --nav-white: #ffffff;
            }

            .navbar {
                position: fixed;
                top: 0; left: 0; width: 100%;
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 15px 5%;
                transition: all 0.4s ease-in-out;
                z-index: 2060; 
                background-color: transparent;
                box-sizing: border-box;
                font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            }

            .navbar.navbar-scrolled {
                background-color: #000000;
                padding: 10px 5%;
                box-shadow: 0 4px 15px rgba(0, 0, 0, 0.8);
            }

            .logo {
                color: var(--nav-red);
                font-size: 1.5rem; /* Slightly smaller for mobile balance */
                font-weight: bold;
                text-decoration: none;
                white-space: nowrap;
                display: inline-block;
                clip-path: path('M 0 0 L 100% 0 L 100% 100% Q 50% 60%, 0 100% Z');
                padding-bottom: 5px; 
            }

            .nav-links {
                display: flex;
                list-style: none;
                gap: 25px;
                margin: 0;
                padding: 0;
                flex-grow: 1;
                margin-left: 40px;
            }

            .nav-links li a {
                color: var(--nav-text-gray);
                text-decoration: none;
                font-size: 0.9rem;
                font-weight: 500;
                transition: 0.3s;
                padding: 10px;
            }

            .nav-links li a:hover { color: var(--nav-white); }

            .nav-right {
                display: flex;
                align-items: center;
                gap: 20px; /* Increased gap for better touch targets */
                z-index: 2110;
            }

            .mobile-menu-btn {
                display: none;
                color: white;
                font-size: 1.3rem;
                cursor: pointer;
            }

            .nav-overlay {
                position: fixed;
                top: 0; left: 0;
                width: 100%; height: 100vh;
                background: rgba(0, 0, 0, 0.8);
                z-index: 2050;
                opacity: 0;
                visibility: hidden;
                transition: opacity 0.4s ease;
            }

            .nav-overlay.active {
                opacity: 1;
                visibility: visible;
            }

            /* MOBILE LAYOUT */
            @media (max-width: 768px) {
                .logo { font-size: 1.3rem; } /* Compact logo for mobile */
                
                .mobile-menu-btn { display: block; }

                .nav-links {
                    position: fixed;
                    top: 0; left: 0;
                    width: 260px; height: 100vh;
                    background-color: var(--nav-bg-dark);
                    flex-direction: column;
                    justify-content: center;
                    align-items: flex-start; /* Aligned left inside drawer */
                    padding: 40px;
                    margin-left: 0;
                    z-index: 2120; 
                    transform: translateX(-100%);
                    transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                    pointer-events: none;
                    box-sizing: border-box;
                }

                .nav-links.active {
                    transform: translateX(0);
                    pointer-events: auto;
                }

                .nav-links li { width: 100%; margin: 10px 0; }
                .nav-links li a { font-size: 1.2rem; padding: 15px 0; border-bottom: 1px solid #333; }
            }
        </style>

        <div class="nav-overlay"></div>
        <nav class="navbar">
            <a href="index.html" class="logo-link" style="text-decoration: none;">
                <div class="logo">Piyush Langde</div>
            </a>

            <ul class="nav-links">
                <li><a href="player.html">Home</a></li>
                <li><a href="skills.html">Skills</a></li>
                <li><a href="projects.html">Project</a></li>
                <li><a href="education.html">Education</a></li>
            </ul>

            <div class="nav-right">
                <div class="profile-icon">
                    <a href="index.html">
                        <img id="navProfileImg" src="images/default-icon.png" alt="User" style="width:32px; height:32px; border-radius:4px; object-fit: cover;">
                    </a>
                </div>
                <i class="fas fa-bars mobile-menu-btn"></i>
            </div>
        </nav>`;
    }

    setupNavbar() {
        const root = this.shadowRoot;
        const menuBtn = root.querySelector('.mobile-menu-btn');
        const navLinks = root.querySelector('.nav-links');
        const overlay = root.querySelector('.nav-overlay');
        const navProfileImg = root.querySelector('#navProfileImg');

        const urlParams = new URLSearchParams(window.location.search);
        const userType = urlParams.get('video');

        // Carry state to all links
        if (userType) {
            const allLinks = root.querySelectorAll('a');
            allLinks.forEach(link => {
                const href = link.getAttribute('href');
                if (href && href !== '#' && !href.startsWith('http')) {
                    const separator = href.includes('?') ? '&' : '?';
                    link.setAttribute('href', `${href}${separator}video=${userType}`);
                }
            });
        }

        

        // --- UPDATED PROFILE & POSTER LOGIC ---
        if (typeof USER_PROFILES !== 'undefined' && navProfileImg) {
            const profile = USER_PROFILES[userType] || USER_PROFILES['default'];
            
            // 1. Update Navbar Profile Icon
            navProfileImg.src = profile.icon;
            navProfileImg.style.border = `2px solid ${profile.color}`;

            // 2. Automatically Update Background Video & Poster (if they exist on page)
            const mainVideo = document.getElementById('mainVideo');
            const videoSource = document.getElementById('videoSource');

            if (mainVideo && videoSource) {
                // Generate Poster URL by changing .mp4 to .jpg in the Cloudinary link
                const posterUrl = profile.video.replace('.mp4', '.jpg').replace('/upload/', '/upload/f_auto,q_auto/');
                
                mainVideo.setAttribute('poster', posterUrl);
                videoSource.src = profile.video;
                
                mainVideo.load(); // Refresh player to show poster/new video
                mainVideo.play().catch(e => console.log("Autoplay prevented:", e));
            }
        }

        const toggleMenu = () => {
            const isOpening = !navLinks.classList.contains('active');
            if (isOpening) {
                navLinks.classList.add('active');
                overlay.classList.add('active');
                menuBtn.classList.replace('fa-bars', 'fa-xmark');
                document.body.style.overflow = 'hidden';
            } else {
                navLinks.classList.remove('active');
                overlay.classList.remove('active');
                menuBtn.classList.replace('fa-xmark', 'fa-bars');
                document.body.style.overflow = 'auto';
            }
        };

        menuBtn?.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMenu();
        });

        overlay?.addEventListener('click', toggleMenu);

        root.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                if (link.getAttribute('href') !== '#') toggleMenu();
            });
        });
    }

    handleScroll() {
        const navbar = this.shadowRoot.querySelector('.navbar');
        if (navbar) {
            navbar.classList.toggle('navbar-scrolled', window.scrollY > 50);
        }
    }
}

customElements.define('custom-navbar', MyNavbar);