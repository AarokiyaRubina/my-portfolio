const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// OBSERVER FOR SECTIONS
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.1 });

const hiddenElements = document.querySelectorAll(".hidden");
hiddenElements.forEach(el => observer.observe(el));

// SECTION SCROLL ANIMATION FALLBACK
const sections = document.querySelectorAll("section");
function revealSectionsOnScroll() {
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const triggerPoint = window.innerHeight - 90;
        if (sectionTop < triggerPoint) {
            section.classList.add("show");
        }
    });
}
window.addEventListener("scroll", revealSectionsOnScroll, { passive: true });
window.addEventListener("load", revealSectionsOnScroll);

// ACTIVE NAVBAR LINK, SCROLL PROGRESS & BACK TO TOP
const navLinks = document.querySelectorAll("nav ul li a");
const navbar = document.querySelector("nav");
const scrollProgressBar = document.getElementById("scroll-progress");
const backToTopBtn = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });

    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.background = "rgba(2,6,23,0.95)";
            navbar.style.boxShadow = "0 4px 20px rgba(0,0,0,0.6)";
        } else {
            navbar.style.background = "rgba(15,23,42,0.86)";
            navbar.style.boxShadow = "none";
        }
    }

    if (scrollProgressBar) {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
        scrollProgressBar.style.width = `${pct.toFixed(1)}%`;
    }

    if (backToTopBtn) {
        if (window.scrollY > 380) {
            backToTopBtn.classList.add("show");
        } else {
            backToTopBtn.classList.remove("show");
        }
    }
}, { passive: true });

if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// PAGE LOAD HOME ANIMATION
window.addEventListener("load", () => {
    const home = document.getElementById("home");
    if (home) {
        setTimeout(() => {
            home.classList.add("show");
        }, 120);
    }
});

// TYPING ANIMATION
const roles = ["Full Stack Developer", "MERN Stack Developer", "Web Developer"];
let roleIndex = 0;
let charIndex = 0;
const typingElement = document.querySelector(".typing");

function typeEffect() {
    if (!typingElement) return;
    if (charIndex < roles[roleIndex].length) {
        typingElement.textContent += roles[roleIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 100);
    } else {
        setTimeout(eraseEffect, 2000);
    }
}

function eraseEffect() {
    if (!typingElement) return;
    if (charIndex > 0) {
        typingElement.textContent = roles[roleIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseEffect, 50);
    } else {
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeEffect, 200);
    }
}

document.addEventListener("DOMContentLoaded", typeEffect);

// 3D NAME LETTER CHOREOGRAPHY (word-safe wrapping, keep trailing initial with last name)
const nameElement = document.getElementById("name");
if (nameElement) {
    const nameText = nameElement.textContent.trim();
    nameElement.textContent = "";

    const rawWords = nameText.split(" ");
    const groupedWords = [];
    for (let i = 0; i < rawWords.length; i++) {
        if (i + 1 < rawWords.length && rawWords[i + 1].length <= 2) {
            groupedWords.push(`${rawWords[i]} ${rawWords[i + 1]}`);
            i++;
        } else {
            groupedWords.push(rawWords[i]);
        }
    }

    let charCounter = 0;
    groupedWords.forEach((word, wordIdx) => {
        const wordSpan = document.createElement("span");
        wordSpan.className = "name-word";

        word.split("").forEach(char => {
            const charSpan = document.createElement("span");
            charSpan.className = "name-char";
            charSpan.textContent = char === " " ? "\u00A0" : char;
            charSpan.style.animationDelay = `${charCounter * 0.05}s`;
            wordSpan.appendChild(charSpan);
            charCounter++;
        });

        nameElement.appendChild(wordSpan);
        if (wordIdx < groupedWords.length - 1) {
            nameElement.appendChild(document.createTextNode(" "));
            charCounter++;
        }
    });
}

// MOBILE MENU TOGGLE
const menuIcon = document.getElementById("menu-icon");
const navLinksMenu = document.getElementById("nav-links");

if (menuIcon && navLinksMenu) {
    const toggleMenu = () => navLinksMenu.classList.toggle("show");
    menuIcon.addEventListener("click", toggleMenu);
    menuIcon.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleMenu();
        }
    });

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navLinksMenu.classList.remove("show");
        });
    });
}

// HERO 3D AVATAR PARALLAX
const homeSection = document.getElementById("home");
const heroImg = document.querySelector(".hero-img");
if (homeSection && heroImg && !prefersReducedMotion) {
    homeSection.addEventListener("mousemove", e => {
        const rect = homeSection.getBoundingClientRect();
        const px = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const py = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        const rotateX = (-py * 10).toFixed(2);
        const rotateY = (px * 12).toFixed(2);
        heroImg.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    homeSection.addEventListener("mouseleave", () => {
        heroImg.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    });
}

// CLICK-TO-FLIP 3D SKILL CARDS
const skillCards = document.querySelectorAll(".skill-card");
skillCards.forEach(card => {
    const toggleFlip = () => card.classList.toggle("flipped");
    card.addEventListener("click", toggleFlip);
    card.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleFlip();
        }
    });
});

// INTERACTIVE 3D TILT & SPOTLIGHT ENGINE FOR CARDS
function attach3DTilt(selector, { maxTilt = 14, scale = 1.03, perspective = 1000 } = {}) {
    if (prefersReducedMotion) return;

    const elements = document.querySelectorAll(selector);
    elements.forEach(el => {
        el.addEventListener("mousemove", e => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const px = (x / rect.width) * 2 - 1;
            const py = (y / rect.height) * 2 - 1;

            const rotateX = (-py * maxTilt).toFixed(2);
            const rotateY = (px * maxTilt).toFixed(2);

            el.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
            el.style.setProperty("--my", `${(y / rect.height) * 100}%`);
            el.style.transform = `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`;
        });

        el.addEventListener("mouseleave", () => {
            el.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });
    });
}

attach3DTilt(".about-card", { maxTilt: 6, scale: 1.01, perspective: 1100 });
attach3DTilt(".timeline-card", { maxTilt: 6, scale: 1.01, perspective: 1100 });
attach3DTilt(".skill-card", { maxTilt: 11, scale: 1.04, perspective: 1000 });
attach3DTilt(".project", { maxTilt: 7, scale: 1.02, perspective: 1200 });
attach3DTilt(".contact-card", { maxTilt: 10, scale: 1.03, perspective: 1000 });

// TOAST HELPER
const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toastEl.classList.remove("show");
    }, 3200);
}

// 3D MODALS (PROJECT DETAILS & RESUME PREVIEW)
const projectData = {
    ecommerce: {
        title: "🛒 E-Commerce Website",
        description: "Full Stack MERN web application featuring product listing, interactive shopping cart, and user authentication with full CRUD operations.",
        highlights: [
            "Dynamic product catalog and shopping cart state management",
            "User authentication workflow for secure sessions",
            "MongoDB CRUD operations backed by Express & Node.js",
            "Responsive UI layout across desktop and mobile viewports"
        ],
        tags: ["MongoDB", "Express", "React", "Node.js"]
    },
    "car-rental": {
        title: "🚗 Car Rental Web Application",
        description: "Interactive vehicle listing and booking web interface designed for smooth browsing and selection.",
        highlights: [
            "Structured vehicle catalog with clear visual hierarchy",
            "Interactive booking interface built with vanilla JavaScript",
            "Responsive CSS grid layout adapting across screen sizes"
        ],
        tags: ["HTML5", "CSS3", "JavaScript"]
    },
    hospital: {
        title: "🏥 Hospital Management Portal",
        description: "Clean management system interface built to organize patient records and appointment workflows.",
        highlights: [
            "Patient information and appointment organization",
            "Structured, easy-to-navigate form and dashboard views",
            "Lightweight client-side data handling"
        ],
        tags: ["HTML5", "CSS3", "JavaScript"]
    },
    furniture: {
        title: "🪑 Furniture Products Website UI",
        description: "Modern responsive product showcase website emphasizing clean layout, visual balance, and product presentation.",
        highlights: [
            "Clean gallery-style product showcase sections",
            "Modern typography, spacing, and card styling",
            "Responsive breakpoints for mobile and desktop"
        ],
        tags: ["HTML5", "CSS3", "Responsive UI"]
    }
};

const projectModal = document.getElementById("project-modal");
const resumeModal = document.getElementById("resume-modal");

function openModal(modal) {
    if (!modal) return;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeAllModals() {
    document.querySelectorAll(".modal-overlay.open").forEach(modal => {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
    });
    document.body.style.overflow = "";
}

document.querySelectorAll(".project").forEach(card => {
    const btn = card.querySelector(".project-btn");
    const key = card.getAttribute("data-project");
    if (!btn || !key || !projectData[key]) return;

    btn.addEventListener("click", () => {
        const data = projectData[key];
        document.getElementById("modal-project-title").textContent = data.title;
        document.getElementById("modal-project-desc").textContent = data.description;

        const list = document.getElementById("modal-project-highlights");
        list.innerHTML = "";
        data.highlights.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            list.appendChild(li);
        });

        const tagsContainer = document.getElementById("modal-project-tags");
        tagsContainer.innerHTML = "";
        data.tags.forEach(tag => {
            const span = document.createElement("span");
            span.textContent = tag;
            tagsContainer.appendChild(span);
        });

        openModal(projectModal);
    });
});

const openResumeBtn = document.getElementById("open-resume-btn");
if (openResumeBtn) {
    openResumeBtn.addEventListener("click", () => openModal(resumeModal));
}

const printResumeBtn = document.getElementById("print-resume-btn");
if (printResumeBtn) {
    printResumeBtn.addEventListener("click", () => window.print());
}

document.querySelectorAll("[data-close-modal]").forEach(btn => {
    btn.addEventListener("click", closeAllModals);
});

document.querySelectorAll(".modal-overlay").forEach(overlay => {
    overlay.addEventListener("click", e => {
        if (e.target === overlay) closeAllModals();
    });
});

window.addEventListener("keydown", e => {
    if (e.key === "Escape") closeAllModals();
});

// INTERACTIVE CONTACT FORM
const contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", e => {
        e.preventDefault();
        const name = document.getElementById("sender-name").value.trim();
        const email = document.getElementById("sender-email").value.trim();
        const message = document.getElementById("sender-message").value.trim();

        if (!name || !email || !message) {
            showToast("Please fill in your name, email, and message.");
            return;
        }

        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
        showToast("Opening your email app with the message ready!");
        window.location.href = `mailto:rubina3106@gmail.com?subject=${subject}&body=${body}`;
        contactForm.reset();
    });
}

// 3D BACKGROUND SCENE (THREE.JS WITH OFFLINE 3D CANVAS FALLBACK)
function init3DBackground() {
    const canvas = document.getElementById("bg-3d");
    if (!canvas || prefersReducedMotion) return;

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    window.addEventListener("mousemove", e => {
        pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    }, { passive: true });

    let scrollProgress = 0;
    function updateScrollProgress() {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        scrollProgress = window.scrollY / maxScroll;
    }
    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });

    if (typeof THREE !== "undefined") {
        initThreeScene(canvas, pointer, () => scrollProgress);
    } else {
        initFallback3DCanvas(canvas, pointer, () => scrollProgress);
    }
}

function createCodeCardTexture(title, lines) {
    const texCanvas = document.createElement("canvas");
    texCanvas.width = 512;
    texCanvas.height = 300;
    const ctx = texCanvas.getContext("2d");

    // Dark glass editor card background
    ctx.fillStyle = "rgba(8, 15, 32, 0.88)";
    ctx.fillRect(0, 0, texCanvas.width, texCanvas.height);

    // Subtle neon border
    ctx.strokeStyle = "rgba(56, 189, 248, 0.55)";
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, texCanvas.width - 4, texCanvas.height - 4);

    // Top bar + window dots
    ctx.fillStyle = "rgba(15, 23, 42, 0.95)";
    ctx.fillRect(4, 4, texCanvas.width - 8, 42);

    const dots = ["#ff5f56", "#ffbd2e", "#27c93f"];
    dots.forEach((col, i) => {
        ctx.beginPath();
        ctx.arc(24 + i * 20, 25, 6, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.fill();
    });

    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 16px Consolas, monospace";
    ctx.fillText(title, 92, 30);

    // Syntax-highlighted code lines
    ctx.font = "500 19px Consolas, monospace";
    lines.forEach((parts, rowIdx) => {
        let x = 22;
        const y = 84 + rowIdx * 34;
        parts.forEach(([text, color]) => {
            ctx.fillStyle = color;
            ctx.fillText(text, x, y);
            x += ctx.measureText(text).width;
        });
    });

    const texture = new THREE.CanvasTexture(texCanvas);
    texture.needsUpdate = true;
    return texture;
}

function createSymbolTileTexture(symbol, accent = "#38bdf8") {
    const texCanvas = document.createElement("canvas");
    texCanvas.width = 256;
    texCanvas.height = 256;
    const ctx = texCanvas.getContext("2d");

    ctx.fillStyle = "rgba(10, 18, 38, 0.86)";
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = accent;
    ctx.lineWidth = 6;
    ctx.strokeRect(6, 6, 244, 244);

    ctx.fillStyle = accent;
    ctx.font = "700 84px Consolas, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(symbol, 128, 132);

    const texture = new THREE.CanvasTexture(texCanvas);
    texture.needsUpdate = true;
    return texture;
}

function initThreeScene(canvas, pointer, getScroll) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.1, 150);
    camera.position.set(0, 0, 18);

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambient);

    const cyanLight = new THREE.PointLight(0x38bdf8, 2.2, 45);
    cyanLight.position.set(8, 6, 12);
    scene.add(cyanLight);

    const indigoLight = new THREE.PointLight(0x818cf8, 1.8, 45);
    indigoLight.position.set(-8, -6, 10);
    scene.add(indigoLight);

    const sceneGroup = new THREE.Group();
    scene.add(sceneGroup);

    const floatingItems = [];
    function registerFloat(obj, pos, rot, rotSpeed, depth, amp = 0.45) {
        obj.position.set(pos[0], pos[1], pos[2]);
        obj.rotation.set(rot[0], rot[1], rot[2]);
        obj.userData = {
            baseX: pos[0],
            baseY: pos[1],
            baseZ: pos[2],
            baseRotX: rot[0],
            baseRotY: rot[1],
            rx: rotSpeed[0],
            ry: rotSpeed[1],
            rz: rotSpeed[2],
            depth,
            amp,
            phase: Math.random() * Math.PI * 2
        };
        sceneGroup.add(obj);
        floatingItems.push(obj);
        return obj;
    }

    // 3D Floating Code Editor Panels
    const reactTex = createCodeCardTexture("App.jsx — React", [
        [["const ", "#c084fc"], ["Portfolio ", "#38bdf8"], ["= () => {", "#e2e8f0"]],
        [["  return ", "#c084fc"], ["<MERNStack", "#34d399"]],
        [["    ui=", "#94a3b8"], ['"responsive"', "#fbbf24"]],
        [["    clean=", "#94a3b8"], ["{true}", "#38bdf8"], [" />", "#34d399"]],
        [["};", "#e2e8f0"]]
    ]);

    const pythonTex = createCodeCardTexture("server.py — Python", [
        [["@app.", "#c084fc"], ["get", "#38bdf8"], ['("/api/dev")', "#fbbf24"]],
        [["def ", "#c084fc"], ["build_solution", "#34d399"], ["():", "#e2e8f0"]],
        [["  stack ", "#e2e8f0"], ["= ", "#38bdf8"], ['["MERN", "Py"]', "#fbbf24"]],
        [["  return ", "#c084fc"], ['{"ready": True}', "#34d399"]]
    ]);

    const terminalTex = createCodeCardTexture("terminal — zsh", [
        [["$ ", "#34d399"], ["npm run dev", "#e2e8f0"]],
        [["✓ ", "#34d399"], ["MongoDB connected", "#38bdf8"]],
        [["$ ", "#34d399"], ["git commit -m ", "#e2e8f0"], ['"ship"', "#fbbf24"]],
        [["✓ ", "#34d399"], ["Build successful", "#c084fc"]]
    ]);

    const panelGeo = new THREE.BoxGeometry(5.2, 3.05, 0.12);
    const edgeMat = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.25,
        metalness: 0.6,
        roughness: 0.3
    });

    function createCodePanel(texture) {
        const frontMat = new THREE.MeshBasicMaterial({
            map: texture,
            transparent: true,
            opacity: 0.42
        });
        return new THREE.Mesh(panelGeo, [edgeMat, edgeMat, edgeMat, edgeMat, frontMat, frontMat]);
    }

    registerFloat(createCodePanel(reactTex), [8.2, 3.3, -2.5], [0.08, -0.38, 0.02], [0.0008, 0.0014, 0], 1.4, 0.45);
    registerFloat(createCodePanel(pythonTex), [-8.6, -2.6, -2.2], [-0.06, 0.36, -0.02], [0.0007, -0.0012, 0], 1.5, 0.42);
    registerFloat(createCodePanel(terminalTex), [7.6, -4.6, -4.2], [-0.1, -0.28, 0.03], [0.0006, 0.001, 0], 1.1, 0.38);

    // 3D Floating Syntax Symbol Cubes (< />, { }, =>, API)
    const tileGeo = new THREE.BoxGeometry(1.45, 1.45, 1.45);
    const symbols = [
        { text: "</>", color: "#38bdf8", pos: [-8.5, 3.9, 0.6], depth: 1.9 },
        { text: "{ }", color: "#818cf8", pos: [3.2, 5.4, -3.5], depth: 1.2 },
        { text: "=>", color: "#34d399", pos: [-3.8, -5.2, -0.4], depth: 1.8 },
        { text: "DB", color: "#c084fc", pos: [9.8, -0.5, 0.4], depth: 2.0 },
        { text: "JS", color: "#fbbf24", pos: [-1.4, 5.6, -4.6], depth: 1.0 }
    ];

    symbols.forEach(s => {
        const tex = createSymbolTileTexture(s.text, s.color);
        const mat = new THREE.MeshBasicMaterial({
            map: tex,
            transparent: true,
            opacity: 0.78
        });
        const cube = new THREE.Mesh(tileGeo, mat);
        registerFloat(
            cube,
            s.pos,
            [Math.random() * 0.5, Math.random() * 0.8, 0],
            [0.004, 0.007, 0.002],
            s.depth,
            0.35
        );
    });

    // Subtle 3D Code Architecture Network Nodes & Connections
    const nodePositions = [];
    const nodeCount = 26;
    for (let i = 0; i < nodeCount; i++) {
        nodePositions.push(new THREE.Vector3(
            (Math.random() - 0.5) * 28,
            (Math.random() - 0.5) * 18,
            (Math.random() - 0.5) * 12 - 5
        ));
    }

    const lineVerts = [];
    for (let i = 0; i < nodeCount; i++) {
        for (let j = i + 1; j < nodeCount; j++) {
            if (nodePositions[i].distanceTo(nodePositions[j]) < 7.8) {
                lineVerts.push(
                    nodePositions[i].x, nodePositions[i].y, nodePositions[i].z,
                    nodePositions[j].x, nodePositions[j].y, nodePositions[j].z
                );
            }
        }
    }

    const netLineGeo = new THREE.BufferGeometry();
    netLineGeo.setAttribute("position", new THREE.Float32BufferAttribute(lineVerts, 3));
    const netLineMat = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.16
    });
    const netLines = new THREE.LineSegments(netLineGeo, netLineMat);
    sceneGroup.add(netLines);

    const netPointsGeo = new THREE.BufferGeometry().setFromPoints(nodePositions);
    const netPointsMat = new THREE.PointsMaterial({
        color: 0x818cf8,
        size: 0.18,
        transparent: true,
        opacity: 0.55
    });
    const netPoints = new THREE.Points(netPointsGeo, netPointsMat);
    sceneGroup.add(netPoints);

    function handleResize() {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        sceneGroup.scale.setScalar(window.innerWidth < 768 ? 0.65 : 1);
    }
    handleResize();
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        const scroll = getScroll();

        pointer.x += (pointer.targetX - pointer.x) * 0.05;
        pointer.y += (pointer.targetY - pointer.y) * 0.05;

        floatingItems.forEach((item, idx) => {
            const d = item.userData;
            if (idx < 3) {
                // Gentle breathing tilt on 3D code panels so code stays legible
                item.rotation.y = d.baseRotY + Math.sin(t * 0.6 + d.phase) * 0.14 + pointer.x * 0.12;
                item.rotation.x = d.baseRotX + Math.cos(t * 0.5 + d.phase) * 0.06 - pointer.y * 0.08;
            } else {
                // Continuous spin on 3D syntax symbol cubes
                item.rotation.x += d.rx;
                item.rotation.y += d.ry;
                item.rotation.z += d.rz;
            }

            item.position.x = d.baseX + pointer.x * d.depth * 0.85;
            item.position.y = d.baseY + Math.sin(t * 0.85 + d.phase) * d.amp + pointer.y * d.depth * 0.65 + scroll * d.depth * 2.0;
        });

        netLines.rotation.y = Math.sin(t * 0.12) * 0.08;
        netPoints.rotation.y = netLines.rotation.y;

        camera.position.x += (pointer.x * 1.2 - camera.position.x) * 0.05;
        camera.position.y += (pointer.y * 0.8 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
    }

    animate();
}

// CODING-THEMED 3D FALLBACK IF OFFLINE
function initFallback3DCanvas(canvas, pointer, getScroll) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const tokens = [
        { text: "</>", rx: 0.15, ry: 0.24, depth: 36, color: "#38bdf8", phase: 0.3 },
        { text: "{ }", rx: 0.84, ry: 0.22, depth: 30, color: "#818cf8", phase: 1.5 },
        { text: "const mern", rx: 0.82, ry: 0.72, depth: 42, color: "#34d399", phase: 2.7 },
        { text: "def py():", rx: 0.18, ry: 0.76, depth: 34, color: "#c084fc", phase: 3.9 },
        { text: "=>", rx: 0.52, ry: 0.15, depth: 24, color: "#fbbf24", phase: 5.1 }
    ];

    let t = 0;
    function draw() {
        requestAnimationFrame(draw);
        ctx.clearRect(0, 0, width, height);

        pointer.x += (pointer.targetX - pointer.x) * 0.05;
        pointer.y += (pointer.targetY - pointer.y) * 0.05;
        const scroll = getScroll();
        t += 0.02;

        tokens.forEach(tok => {
            const x = tok.rx * width + pointer.x * tok.depth;
            const y = tok.ry * height + Math.sin(t + tok.phase) * 14 - pointer.y * tok.depth - scroll * tok.depth * 1.4;
            const tilt = Math.sin(t * 0.7 + tok.phase) * 0.14;

            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(tilt);
            ctx.fillStyle = "rgba(10, 18, 38, 0.75)";
            ctx.strokeStyle = tok.color;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.roundRect(-64, -24, 128, 48, 10);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = tok.color;
            ctx.font = "700 18px Consolas, monospace";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(tok.text, 0, 1);
            ctx.restore();
        });
    }

    draw();
}

init3DBackground();
