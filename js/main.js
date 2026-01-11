// Creative Three.js Ambient Background
import * as THREE from 'three';

// Scene variables
let scene, camera, renderer;
let particleSystem;
let geometricShapes = [];
let lights = [];
let mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
let scrollY = 0;
let scrollProgress = 0;
let isVisible = true;
let animationFrameId = null;
let lastUpdateTime = 0;
const targetFPS = 30;
const frameInterval = 1000 / targetFPS;

// Color scheme from portfolio
const colors = {
    primary: 0x6366f1,
    secondary: 0x8b5cf6,
    accent: 0xec4899
};

// Initialize Three.js scene
function initThreeJS() {
    const canvas = document.getElementById('three-canvas');
    if (!canvas) {
        console.error('Canvas element not found');
        return;
    }

    // Scene setup
    scene = new THREE.Scene();

    // Camera setup
    camera = new THREE.PerspectiveCamera(
        85,
        window.innerWidth / window.innerHeight,
        0.1,
        2000
    );
    camera.position.set(0, 0, 20);

    // Renderer setup with performance optimizations
    const isLowEndDevice = navigator.hardwareConcurrency <= 4 || 
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: !isLowEndDevice,
        powerPreference: "high-performance"
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = false;

    // Setup lighting
    setupLighting();

    // Create particle system
    createParticleSystem(isLowEndDevice);

    // Create geometric elements
    createGeometricElements();

    // Create subtle grid
    createGrid();

    // Setup event handlers
    setupEventHandlers();

    // Start animation loop
    startAnimation();
}

// Setup atmospheric lighting
function setupLighting() {
    // Ambient light - increased for better visibility
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    // Point lights with portfolio colors - increased intensity
    const light1 = new THREE.PointLight(colors.primary, 1.2, 100);
    light1.position.set(10, 10, 10);
    scene.add(light1);
    lights.push(light1);

    const light2 = new THREE.PointLight(colors.secondary, 1.0, 100);
    light2.position.set(-10, -10, 10);
    scene.add(light2);
    lights.push(light2);

    const light3 = new THREE.PointLight(colors.accent, 0.8, 100);
    light3.position.set(0, 15, 5);
    scene.add(light3);
    lights.push(light3);

    // Add directional light for better overall illumination
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.4);
    directionalLight.position.set(5, 10, 5);
    scene.add(directionalLight);
}

// Create particle system
function createParticleSystem(isLowEndDevice) {
    const particleCount = isLowEndDevice ? 150 : 250;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const velocities = [];

    const color1 = new THREE.Color(0x6366f1);
    const color2 = new THREE.Color(0x8b5cf6);
    const color3 = new THREE.Color(0xec4899);

    for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        
        // Random position in sphere
        const radius = 30 + Math.random() * 40;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(Math.random() * 2 - 1);
        
        positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i3 + 2] = radius * Math.cos(phi);

        // Color gradient
        const colorChoice = Math.random();
        let color;
        if (colorChoice < 0.33) {
            color = color1;
        } else if (colorChoice < 0.66) {
            color = color2;
        } else {
            color = color3;
        }

        colors[i3] = color.r;
        colors[i3 + 1] = color.g;
        colors[i3 + 2] = color.b;

        sizes[i] = Math.random() * 2 + 0.5;
        
        velocities.push({
            x: (Math.random() - 0.5) * 0.01,
            y: (Math.random() - 0.5) * 0.01,
            z: (Math.random() - 0.5) * 0.01
        });
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const material = new THREE.ShaderMaterial({
        uniforms: {
            time: { value: 0 }
        },
        vertexColors: true,
        transparent: true,
        blending: THREE.AdditiveBlending,
        vertexShader: `
            attribute float size;
            varying vec3 vColor;
            uniform float time;
            
            void main() {
                vColor = color;
                vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                gl_PointSize = size * (300.0 / -mvPosition.z);
                gl_Position = projectionMatrix * mvPosition;
            }
        `,
        fragmentShader: `
            varying vec3 vColor;
            
            void main() {
                float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
                float alpha = 1.0 - smoothstep(0.0, 0.5, distanceToCenter);
                gl_FragColor = vec4(vColor, alpha * 0.7);
            }
        `
    });

    particleSystem = new THREE.Points(geometry, material);
    particleSystem.userData.velocities = velocities;
    scene.add(particleSystem);
}

// Create geometric elements
function createGeometricElements() {
    const shapes = [
        { type: 'sphere', color: colors.primary, size: 2.0, position: [-15, 8, -10] },
        { type: 'box', color: colors.secondary, size: 1.8, position: [15, -8, -12] },
        { type: 'torus', color: colors.accent, size: 1.5, position: [-10, -10, -8] },
        { type: 'octahedron', color: colors.primary, size: 1.2, position: [12, 10, -14] },
        { type: 'tetrahedron', color: colors.secondary, size: 1.5, position: [0, -12, -9] },
        { type: 'sphere', color: colors.accent, size: 1.3, position: [-18, -5, -11] },
        { type: 'box', color: colors.primary, size: 1.4, position: [18, 6, -13] }
    ];

    shapes.forEach((shapeData, index) => {
        let geometry;
        
        switch (shapeData.type) {
            case 'sphere':
                geometry = new THREE.SphereGeometry(shapeData.size, 16, 16);
                break;
            case 'box':
                geometry = new THREE.BoxGeometry(shapeData.size, shapeData.size, shapeData.size);
                break;
            case 'torus':
                geometry = new THREE.TorusGeometry(shapeData.size, 0.3, 8, 16);
                break;
            case 'octahedron':
                geometry = new THREE.OctahedronGeometry(shapeData.size, 0);
                break;
            case 'tetrahedron':
                geometry = new THREE.TetrahedronGeometry(shapeData.size, 0);
                break;
        }

        const material = new THREE.MeshStandardMaterial({
            color: shapeData.color,
            transparent: true,
            opacity: 0.25,
            wireframe: false,
            metalness: 0.3,
            roughness: 0.7,
            emissive: shapeData.color,
            emissiveIntensity: 0.2
        });

        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(...shapeData.position);
        
        mesh.userData = {
            basePosition: mesh.position.clone(),
            rotationSpeed: 0.003 + Math.random() * 0.003,
            floatSpeed: 0.3 + Math.random() * 0.2,
            index: index
        };

        scene.add(mesh);
        geometricShapes.push(mesh);
    });
}

// Create subtle grid
function createGrid() {
    const gridHelper = new THREE.GridHelper(50, 50, colors.primary, colors.primary);
    gridHelper.material.opacity = 0.1;
    gridHelper.material.transparent = true;
    gridHelper.position.z = -20;
    scene.add(gridHelper);
}

// Setup event handlers
function setupEventHandlers() {
    // Mouse movement
    let mouseMoveTimeout;
    document.addEventListener('mousemove', (e) => {
        mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
        
        clearTimeout(mouseMoveTimeout);
        mouseMoveTimeout = setTimeout(() => {
            mouse.targetX = 0;
            mouse.targetY = 0;
        }, 2000);
    });

    // Scroll
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                scrollY = window.pageYOffset || document.documentElement.scrollTop;
                const windowHeight = window.innerHeight;
                const documentHeight = document.documentElement.scrollHeight;
                scrollProgress = Math.min(scrollY / (documentHeight - windowHeight), 1);
                ticking = false;
            });
            ticking = true;
        }
    });

    // Window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            if (camera && renderer) {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            }
        }, 250);
    });

    // Visibility change
    document.addEventListener('visibilitychange', () => {
        isVisible = !document.hidden;
        if (!isVisible) {
            stopAnimation();
        } else {
            startAnimation();
        }
    });

    // Intersection Observer for canvas visibility
    const canvas = document.getElementById('three-canvas');
    if (canvas) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                isVisible = entry.isIntersecting && !document.hidden;
                if (!isVisible) {
                    stopAnimation();
                } else {
                    startAnimation();
                }
            });
        }, { threshold: 0.1 });
        observer.observe(canvas);
    }
}

// Lerp function for smooth interpolation
function lerp(start, end, factor) {
    return start + (end - start) * factor;
}

// Animation loop
function animate() {
    if (!isVisible || !scene || !camera || !renderer) return;

    const now = performance.now();
    if (now - lastUpdateTime < frameInterval) {
        animationFrameId = requestAnimationFrame(animate);
        return;
    }
    lastUpdateTime = now;

    const time = Date.now() * 0.001;

    // Smooth mouse tracking
    mouse.x = lerp(mouse.x, mouse.targetX, 0.05);
    mouse.y = lerp(mouse.y, mouse.targetY, 0.05);

    // Camera rotation based on mouse (subtle)
    camera.rotation.x = mouse.y * 0.1;
    camera.rotation.y = mouse.x * 0.1;

    // Camera position based on scroll
    camera.position.z = 20 + scrollProgress * 5;
    camera.position.y = scrollProgress * 2 + Math.sin(time * 0.3) * 1;
    camera.position.x = mouse.x * 2;

    // Animate particles
    if (particleSystem && Math.floor(time * 2) % 2 === 0) {
        const positions = particleSystem.geometry.attributes.position.array;
        const velocities = particleSystem.userData.velocities;
        
        for (let i = 0; i < velocities.length; i++) {
            const i3 = i * 3;
            
            // Adjust velocity based on scroll
            const scrollMultiplier = 1 + scrollProgress * 0.5;
            positions[i3] += velocities[i].x * scrollMultiplier;
            positions[i3 + 1] += velocities[i].y * scrollMultiplier;
            positions[i3 + 2] += velocities[i].z * scrollMultiplier;
            
            // Wrap around
            if (Math.abs(positions[i3]) > 70) velocities[i].x *= -1;
            if (Math.abs(positions[i3 + 1]) > 70) velocities[i].y *= -1;
            if (Math.abs(positions[i3 + 2]) > 70) velocities[i].z *= -1;
        }
        
        particleSystem.geometry.attributes.position.needsUpdate = true;
        particleSystem.material.uniforms.time.value = time;
    }

    // Animate geometric shapes
    if (Math.floor(time * 2) % 2 === 0) {
        geometricShapes.forEach((shape, index) => {
            shape.rotation.x += shape.userData.rotationSpeed;
            shape.rotation.y += shape.userData.rotationSpeed * 0.7;
            shape.rotation.z += shape.userData.rotationSpeed * 0.5;
            
            // Floating animation
            const floatOffset = Math.sin(time * shape.userData.floatSpeed + index) * 0.5;
            shape.position.y = shape.userData.basePosition.y + floatOffset;
            
            // Parallax effect based on mouse - more pronounced
            shape.position.x = shape.userData.basePosition.x + mouse.x * 3;
            shape.position.z = shape.userData.basePosition.z + mouse.y * 3;
            shape.position.y = shape.userData.basePosition.y + mouse.y * 2;
            
            // Scroll-based opacity
            shape.material.opacity = 0.25 + scrollProgress * 0.15;
        });
    }

    // Animate lights
    if (Math.floor(time * 3) % 3 === 0) {
        lights.forEach((light, index) => {
            const angle = time * 0.2 + index * Math.PI * 0.4;
            light.position.x = Math.cos(angle) * 15;
            light.position.y = Math.sin(angle) * 10;
        });
    }

    renderer.render(scene, camera);
    animationFrameId = requestAnimationFrame(animate);
}

// Start animation
function startAnimation() {
    if (animationFrameId) return;
    lastUpdateTime = performance.now();
    animate();
}

// Stop animation
function stopAnimation() {
    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
    }
}

// Initialize on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initThreeJS);
} else {
    initThreeJS();
}

