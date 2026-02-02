import { useEffect, useLayoutEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { sections } from '../data/sections';

gsap.registerPlugin(ScrollTrigger);

const vertexShader = `
    varying vec3 vNormal;
    void main() {
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
`;

const fragmentShader = `
    varying vec3 vNormal;
    void main() {
        float intensity = pow(0.6 - dot(vNormal, vec3(0, 0, 1.0)), 2.0);
        gl_FragColor = vec4(0.3, 0.6, 1.0, 1.0) * intensity * 1.5;
    }
`;

const EarthScene = ({ onProgress }) => {
    const mountRef = useRef(null);
    const earthRef = useRef(null);
    const cloudsRef = useRef(null);
    const sceneRef = useRef(null);
    const cameraRef = useRef(null);

    useLayoutEffect(() => {
        // Three.js Setup
            const scene = new THREE.Scene();
            sceneRef.current = scene;
            scene.fog = new THREE.FogExp2(0x000000, 0.02);

            const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
            camera.position.set(0, 0, 5);
            cameraRef.current = camera;

            const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.outputColorSpace = THREE.SRGBColorSpace;
            
            if (mountRef.current) {
                // Robust cleanup: Clear any existing children to prevent duplication
                while(mountRef.current.firstChild) {
                    mountRef.current.removeChild(mountRef.current.firstChild);
                }
                mountRef.current.appendChild(renderer.domElement);
            }

            // Loading Manager
            const manager = new THREE.LoadingManager();
            manager.onProgress = (url, itemsLoaded, itemsTotal) => {
                const progress = (itemsLoaded / itemsTotal) * 100;
                onProgress(progress);
            };
            
            // Fallback for safety in case textures load too fast or are cached
            manager.onLoad = () => {
                onProgress(100);
            };

            const textureLoader = new THREE.TextureLoader(manager);
            const baseUrl = import.meta.env.BASE_URL;
            const earthMap = textureLoader.load(`${baseUrl}assets/earth-blue-marble.jpg`);
            const bumpMap = textureLoader.load(`${baseUrl}assets/earth-topology.png`);
            const cloudMap = textureLoader.load(`${baseUrl}assets/earth-clouds.png`);
            
            const earthGeometry = new THREE.SphereGeometry(1.5, 64, 64);
            const earthMaterial = new THREE.MeshPhongMaterial({
                map: earthMap,
                bumpMap: bumpMap,
                bumpScale: 0.05,
                specular: new THREE.Color(0x333333),
                shininess: 5,
            });
            const earth = new THREE.Mesh(earthGeometry, earthMaterial);
            earthRef.current = earth;
            scene.add(earth);

            const cloudGeometry = new THREE.SphereGeometry(1.53, 64, 64);
            const cloudMaterial = new THREE.MeshPhongMaterial({
                map: cloudMap,
                transparent: true,
                opacity: 0.8,
                blending: THREE.AdditiveBlending,
                side: THREE.DoubleSide
            });
            const clouds = new THREE.Mesh(cloudGeometry, cloudMaterial);
            cloudsRef.current = clouds;
            scene.add(clouds);

            const atmosphereGeometry = new THREE.SphereGeometry(1.7, 64, 64);
            const atmosphereMaterial = new THREE.ShaderMaterial({
                vertexShader,
                fragmentShader,
                blending: THREE.AdditiveBlending,
                side: THREE.BackSide,
                transparent: true
            });
            const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
            scene.add(atmosphere);

            const starGeometry = new THREE.BufferGeometry();
            const starMaterial = new THREE.PointsMaterial({color: 0xffffff, size: 0.02});
            const starVertices = [];
            for(let i=0; i<3000; i++) {
                const x = (Math.random() - 0.5) * 40;
                const y = (Math.random() - 0.5) * 40;
                const z = (Math.random() - 0.5) * 40;
                if(Math.abs(x) < 3 && Math.abs(y) < 3 && Math.abs(z) < 3) continue;
                starVertices.push(x,y,z);
            }
            starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
            const stars = new THREE.Points(starGeometry, starMaterial);
            scene.add(stars);

            const ambientLight = new THREE.AmbientLight(0x333333);
            scene.add(ambientLight);
            const sunLight = new THREE.DirectionalLight(0xffffff, 1.5);
            sunLight.position.set(5, 3, 5);
            scene.add(sunLight);
            const pointLight = new THREE.PointLight(0x4444ff, 0.5);
            pointLight.position.set(-5, -2, -5);
            scene.add(pointLight);

            let frameId;
            const animate = () => {
                frameId = requestAnimationFrame(animate);
                if (earthRef.current) {
                   earthRef.current.rotation.y += 0.0002; 
                }
                if (cloudsRef.current) cloudsRef.current.rotation.y += 0.0003;
                stars.rotation.y -= 0.0001;
                renderer.render(scene, camera);
            };

            animate();

            // GSAP Animations
            let ctx = gsap.context(() => {
                const masterTimeline = gsap.timeline({
                    scrollTrigger: {
                        trigger: "#scroll-wrapper",
                        start: "top top",
                        end: "bottom bottom",
                        scrub: 1,
                        markers: false, // Set to true if debugging needed
                    }
                });

                sections.forEach((section, index) => {
                    if (index === 0) return;
                    masterTimeline.to(camera.position, {
                        x: section.cameraPos.x,
                        y: section.cameraPos.y,
                        z: section.cameraPos.z,
                        ease: "power1.inOut"
                    }, index - 1);
                    masterTimeline.to(earth.rotation, {
                        y: section.targetRot.y,
                        x: section.targetRot.x,
                        z: section.targetRot.z,
                        ease: "power1.inOut"
                    }, index - 1);
                });
                
                // Delay refresh to ensure DOM is ready
                setTimeout(() => ScrollTrigger.refresh(), 100);
            });

            const handleResize = () => {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
                ScrollTrigger.refresh();
            };

            window.addEventListener('resize', handleResize);
            
            // Return cleanup function to the context
            return () => {
                window.removeEventListener('resize', handleResize);
                cancelAnimationFrame(frameId);
                if (mountRef.current && renderer.domElement) {
                   mountRef.current.removeChild(renderer.domElement);
                }
                renderer.dispose();
                ctx.revert(); // Revert GSAP context
                ScrollTrigger.getAll().forEach(t => t.kill()); // Kill ScrollTriggers explicitly
            };
        
    }, []);

    return <div id="canvas-container" ref={mountRef} />;
};

export default EarthScene;
