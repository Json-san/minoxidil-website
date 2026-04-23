/**
 * Calvon 3D Product Scrollytelling
 * Uses Three.js for rendering and GSAP for scroll-synchronized animations.
 * Updated to use ES Modules for reliable library loading.
 */

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Setup Scene
    const container = document.getElementById('canvas-container');
    const canvas = document.getElementById('product-canvas');

    if (!container || !canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // 2. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 3);
    mainLight.position.set(5, 5, 5);
    scene.add(mainLight);

    const rimLight = new THREE.PointLight(0xff3e3e, 5);
    rimLight.position.set(-5, -2, -2);
    scene.add(rimLight);

    // 3. Load Model
    let product;

    function createProceduralBottle() {
        const group = new THREE.Group();
        const bodyGeom = new THREE.CylinderGeometry(0.8, 0.8, 2.5, 32);
        const bodyMat = new THREE.MeshPhysicalMaterial({
            color: 0x0a0a0a,
            metalness: 0.9,
            roughness: 0.1,
            clearcoat: 1.0
        });
        const body = new THREE.Mesh(bodyGeom, bodyMat);
        group.add(body);

        const capGeom = new THREE.CylinderGeometry(0.5, 0.8, 0.6, 32);
        const capMat = new THREE.MeshPhysicalMaterial({ color: 0x333333, metalness: 1 });
        const cap = new THREE.Mesh(capGeom, capMat);
        cap.position.y = 1.5;
        group.add(cap);

        return group;
    }

    const loader = new GLTFLoader();
    const modelUrl = 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/WaterBottle/glTF-Binary/WaterBottle.glb';

    loader.load(modelUrl, (gltf) => {
        product = gltf.scene;
        product.scale.set(12, 12, 12);
        initAnimation();
    }, undefined, (error) => {
        console.warn('Using fallback bottle.', error);
        product = createProceduralBottle();
        product.scale.set(1.2, 1.2, 1.2);
        initAnimation();
    });

    function initAnimation() {
        scene.add(product);
        product.position.y = -5;
        product.rotation.x = 0.2;

        gsap.registerPlugin(ScrollTrigger);

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: ".product-3d-section",
                start: "top top",
                end: "bottom bottom",
                scrub: 1,
                invalidateOnRefresh: true
            }
        });

        tl.to(product.position, { y: 0, duration: 2 }, 0)
            .to(product.rotation, { y: Math.PI * 4, duration: 4 }, 0)
            .to(product.scale, { x: 1.5, y: 1.5, z: 1.5, duration: 1 }, 1)
            .to(product.position, { y: 5, duration: 2 }, 4);

        const stages = [
            { id: "#stage-1 .feature-label", time: 1 },
            { id: "#stage-2 .feature-label", time: 2 },
            { id: "#stage-3 .feature-label", time: 3 }
        ];

        stages.forEach((stage, i) => {
            tl.to(stage.id, {
                opacity: 1,
                y: 0,
                duration: 0.5,
                onStart: () => document.querySelector(stage.id).classList.add('active'),
                onReverseComplete: () => document.querySelector(stage.id).classList.remove('active')
            }, stage.time)
                .to(stage.id, {
                    opacity: 0,
                    y: -20,
                    duration: 0.5,
                    onComplete: () => document.querySelector(stage.id).classList.remove('active'),
                    onReverseComplete: () => document.querySelector(stage.id).classList.add('active')
                }, stage.time + 0.8);
        });
    }

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    function animate() {
        requestAnimationFrame(animate);
        renderer.render(scene, camera);
    }
    animate();
});
