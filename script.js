// Initialisation de Reveal.js
Reveal.initialize({
    hash: true,
    transition: 'convex',
    transitionSpeed: 'default',
    backgroundTransition: 'zoom',
    slideNumber: true,
    controls: true,
    progress: true,
    center: true,
    mouseWheel: true,
    width: 1920,
    height: 1080,
    margin: 0.04,
    minScale: 0.2,
    maxScale: 2.0,
    view: 'scroll',
});

// Configuration de particles.js pour le fond animé
particlesJS('particles-background', {
    particles: {
        number: {
            value: 80,
            density: {
                enable: true,
                value_area: 800
            }
        },
        color: {
            value: ['#c1272d', '#006233', '#FFD700']
        },
        shape: {
            type: 'circle',
            stroke: {
                width: 0,
                color: '#000000'
            }
        },
        opacity: {
            value: 0.5,
            random: true,
            anim: {
                enable: true,
                speed: 1,
                opacity_min: 0.1,
                sync: false
            }
        },
        size: {
            value: 5,
            random: true,
            anim: {
                enable: true,
                speed: 2,
                size_min: 0.1,
                sync: false
            }
        },
        line_linked: {
            enable: true,
            distance: 150,
            color: '#FFD700',
            opacity: 0.4,
            width: 1
        },
        move: {
            enable: true,
            speed: 2,
            direction: 'none',
            random: true,
            straight: false,
            out_mode: 'out',
            bounce: false,
            attract: {
                enable: true,
                rotateX: 600,
                rotateY: 1200
            }
        }
    },
    interactivity: {
        detect_on: 'canvas',
        events: {
            onhover: {
                enable: true,
                mode: 'grab'
            },
            onclick: {
                enable: true,
                mode: 'push'
            },
            resize: true
        },
        modes: {
            grab: {
                distance: 200,
                line_linked: {
                    opacity: 1
                }
            },
            push: {
                particles_nb: 4
            }
        }
    },
    retina_detect: true
});

// Animation 3D pour le titre avec Three.js
function createHero3D() {
    const container = document.getElementById('hero-3d');
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    renderer.setSize(400, 400);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Création d'étoiles dorées
    const starGeometry = new THREE.SphereGeometry(0.1, 24, 24);
    const starMaterial = new THREE.MeshBasicMaterial({ color: 0xFFD700 });
    const stars = [];

    for (let i = 0; i < 50; i++) {
        const star = new THREE.Mesh(starGeometry, starMaterial);
        star.position.x = (Math.random() - 0.5) * 20;
        star.position.y = (Math.random() - 0.5) * 20;
        star.position.z = (Math.random() - 0.5) * 20;
        scene.add(star);
        stars.push(star);
    }

    // Création d'un tore (anneau) aux couleurs du drapeau marocain
    const torusGeometry = new THREE.TorusGeometry(3, 0.5, 16, 100);
    const torusMaterial = new THREE.MeshPhongMaterial({
        color: 0xc1272d,
        emissive: 0x006233,
        shininess: 100
    });
    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    scene.add(torus);

    // Lumières
    const pointLight = new THREE.PointLight(0xFFD700, 1);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    camera.position.z = 10;

    // Animation
    function animate() {
        requestAnimationFrame(animate);

        torus.rotation.x += 0.01;
        torus.rotation.y += 0.01;

        stars.forEach((star, index) => {
            star.position.y += Math.sin(Date.now() * 0.001 + index) * 0.01;
            star.rotation.x += 0.02;
            star.rotation.y += 0.02;
        });

        renderer.render(scene, camera);
    }

    animate();

    // Responsive
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
    });
}

// Animation 3D pour la conclusion
function createConclusion3D() {
    const container = document.getElementById('conclusion-3d');
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    renderer.setSize(400, 300);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Création d'un cube avec les couleurs du Maroc
    const geometry = new THREE.BoxGeometry(2, 2, 2);
    const materials = [
        new THREE.MeshPhongMaterial({ color: 0xc1272d }),
        new THREE.MeshPhongMaterial({ color: 0x006233 }),
        new THREE.MeshPhongMaterial({ color: 0xFFD700 }),
        new THREE.MeshPhongMaterial({ color: 0xc1272d }),
        new THREE.MeshPhongMaterial({ color: 0x006233 }),
        new THREE.MeshPhongMaterial({ color: 0xFFD700 })
    ];
    const cube = new THREE.Mesh(geometry, materials);
    scene.add(cube);

    // Particules autour du cube
    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 100;
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 10;
        positions[i + 1] = (Math.random() - 0.5) * 10;
        positions[i + 2] = (Math.random() - 0.5) * 10;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMaterial = new THREE.PointsMaterial({
        color: 0xFFD700,
        size: 0.1
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Lumières
    const pointLight = new THREE.PointLight(0xFFD700, 1);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    camera.position.z = 7;

    // Animation
    function animate() {
        requestAnimationFrame(animate);

        cube.rotation.x += 0.02;
        cube.rotation.y += 0.02;

        particles.rotation.x += 0.001;
        particles.rotation.y += 0.001;

        renderer.render(scene, camera);
    }

    animate();
}

// Initialiser les animations 3D quand les slides correspondantes sont visibles
Reveal.on('slidechanged', event => {
    if (event.indexh === 0) {
        createHero3D();
    } else if (event.indexh === 9) {
        createConclusion3D();
    }
});

// Initialiser les animations 3D au chargement
setTimeout(() => {
    if (Reveal.getIndices().h === 0) {
        createHero3D();
    }
}, 500);

// Effet de parallaxe sur le mouvement de la souris
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.card-3d, .stat-card, .opportunity-card');
    const mouseX = e.clientX / window.innerWidth - 0.5;
    const mouseY = e.clientY / window.innerHeight - 0.5;

    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const cardCenterX = rect.left + rect.width / 2;
        const cardCenterY = rect.top + rect.height / 2;
        const distanceX = (e.clientX - cardCenterX) / 50;
        const distanceY = (e.clientY - cardCenterY) / 50;

        card.style.transform = `
            perspective(1000px)
            rotateY(${distanceX}deg)
            rotateX(${-distanceY}deg)
            translateZ(10px)
        `;
    });
});

// Réinitialiser la transformation quand la souris quitte un élément
document.querySelectorAll('.card-3d, .stat-card, .opportunity-card').forEach(card => {
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) translateZ(0)';
    });
});

// Animation des éléments au scroll
Reveal.on('slidechanged', event => {
    const currentSlide = event.currentSlide;

    // Animer les éléments avec data-delay
    const animatedElements = currentSlide.querySelectorAll('[data-delay]');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        const delay = element.getAttribute('data-delay');
        setTimeout(() => {
            element.style.transition = 'opacity 0.5s ease-out';
            element.style.opacity = '1';
        }, parseInt(delay));
    });
});

// Effet de confettis lors de l'arrivée sur la dernière slide
Reveal.on('slidechanged', event => {
    if (event.indexh === 9) { // Dernière slide
        createConfetti();
    }
});

function createConfetti() {
    const colors = ['#c1272d', '#006233', '#FFD700'];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            confetti.style.opacity = '1';
            confetti.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
            confetti.style.transition = 'all 3s ease-out';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '10000';
            document.body.appendChild(confetti);

            setTimeout(() => {
                confetti.style.top = window.innerHeight + 'px';
                confetti.style.opacity = '0';
                confetti.style.transform = 'rotate(' + (Math.random() * 720) + 'deg)';
            }, 10);

            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }, i * 50);
    }
}

// Ajouter des effets sonores au survol (optionnel)
const hoverSound = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBDbJ+v5YFBqp9pR3RIYbCXWl4aJGEwBQ+7PL');

document.querySelectorAll('.card-3d, .stat-card, .culture-card').forEach(element => {
    element.addEventListener('mouseenter', () => {
        // Animation de vibration légère
        element.style.animation = 'none';
        setTimeout(() => {
            element.style.animation = '';
        }, 10);
    });
});

// Console Easter Egg
console.log('%c🇲🇦 La Jeunesse Marocaine 🇲🇦', 'font-size: 30px; font-weight: bold; color: #c1272d; text-shadow: 2px 2px #006233;');
console.log('%cUne présentation créée avec passion!', 'font-size: 16px; color: #FFD700;');
console.log('%cUtilisez les flèches ← → pour naviguer', 'font-size: 14px; color: #00f2fe;');

// Gestion du clavier
document.addEventListener('keydown', (e) => {
    // Touche F pour mode plein écran
    if (e.key === 'f' || e.key === 'F') {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    }
});

// Précharger les ressources pour une meilleure performance
window.addEventListener('load', () => {
    console.log('🎉 Présentation chargée avec succès!');

    // Ajouter une classe pour indiquer que tout est chargé
    document.body.classList.add('loaded');
});

// Animation de chargement
const style = document.createElement('style');
style.textContent = `
    body:not(.loaded) {
        opacity: 0;
        transition: opacity 0.5s ease-in;
    }
    body.loaded {
        opacity: 1;
    }
`;
document.head.appendChild(style);
