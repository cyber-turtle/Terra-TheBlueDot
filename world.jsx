import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ArrowRight, X, Play, ChevronRight } from 'lucide-react';

// --- Styles & Global CSS ---
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500;600&family=SF+Pro+Display:wght@300;500;700&family=JetBrains+Mono:wght@400;500&display=swap');

    body {
      margin: 0;
      overflow-x: hidden;
      background-color: #000000;
      color: #ffffff;
      font-family: 'Inter', sans-serif;
      -webkit-font-smoothing: antialiased;
    }

    /* Hide scrollbar */
    ::-webkit-scrollbar { display: none; }
    html { -ms-overflow-style: none; scrollbar-width: none; }

    #canvas-container {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      z-index: 0;
      pointer-events: none;
    }

    /* Liquid Glass Card Style */
    .liquid-card {
      background: rgba(30, 30, 30, 0.4);
      backdrop-filter: blur(40px) saturate(180%);
      -webkit-backdrop-filter: blur(40px) saturate(180%);
      border-radius: 32px;
      box-shadow: 0 20px 40px rgba(0,0,0,0.4);
      border: none;
      box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.1), 0 20px 40px rgba(0,0,0,0.4); 
      transition: transform 0.3s ease, background 0.3s ease;
    }
    
    /* Modal Backdrop */
    .modal-backdrop {
      background: rgba(0, 0, 0, 0.85);
      backdrop-filter: blur(20px);
    }

    .loader {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: #000;
      z-index: 9999;
      display: flex;
      justify-content: center;
      align-items: center;
      transition: opacity 1s ease-out;
    }

    h1, h2, h3, h4 {
      font-family: 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif;
      letter-spacing: -0.02em;
    }

    .font-mono {
      font-family: 'JetBrains Mono', monospace;
    }

    @keyframes loading {
      0% { width: 0%; transform: translateX(-100%); }
      50% { width: 100%; transform: translateX(0); }
      100% { width: 0%; transform: translateX(100%); }
    }

    @keyframes slideIn {
      from { transform: translateX(100%); }
      to { transform: translateX(0); }
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
  `}</style>
);

// --- Shaders for Atmosphere ---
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

// --- Data for Sections ---
const sections = [
  {
    id: 1,
    title: "The Blue Marble",
    subtitle: "ORIGIN",
    content: "Floating in the cosmic dark, a sphere of silicate rock and water. It is the only home we have ever known.",
    details: "The 'Blue Marble' image, taken by Apollo 17 in 1972, changed human consciousness forever. It revealed Earth as a finite, fragile island of life in an infinite void. This perspective shift, known as the Overview Effect, highlights the unity of our planet and the artificiality of borders.",
    stats: { "Radius": "6,371 km", "Mass": "5.97 × 10^24 kg", "Age": "4.54 Billion Years" },
    align: "center",
    cameraPos: { x: 0, y: 0, z: 5 },
    targetRot: { x: 0, y: 0, z: 0 }
  },
  {
    id: 2,
    title: "4.5 Billion Years",
    subtitle: "HISTORY",
    content: "Formed from the dust of dead stars, the Earth has witnessed the rise and fall of countless epochs. From molten rock to the first breath of life.",
    details: "Earth's history is divided into geological eons. The Hadean Eon was a hellscape of magma. The Archean saw the first microbial life. The Proterozoic brought oxygen. And the Phanerozoic, the current eon, exploded with complex life. We are but a blink in this timeline.",
    stats: { "First Life": "3.7 BYA", "Oxygenation": "2.4 BYA", "Dinosaurs": "230 MYA" },
    align: "left",
    cameraPos: { x: -2, y: 0.5, z: 3.5 },
    targetRot: { x: 0.1, y: 1.5, z: 0 }
  },
  {
    id: 3,
    title: "The Hydrosphere",
    subtitle: "WATER",
    content: "71% of the surface is covered in water. The oceans drive our weather, regulate temperature, and support most life on Earth.",
    details: "The ocean is the planet's heat battery, absorbing 90% of excess heat from climate change. It is a three-dimensional world of currents, pressures, and ecosystems, most of which remains unexplored. The Great Ocean Conveyor Belt circulates nutrients around the globe.",
    stats: { "Volume": "1.3B km³", "Avg Depth": "3,688 m", "Salt Content": "3.5%" },
    align: "right",
    cameraPos: { x: 2.5, y: -0.5, z: 3.2 },
    targetRot: { x: -0.1, y: 3.0, z: 0.1 }
  },
  {
    id: 4,
    title: "Thin Blue Line",
    subtitle: "ATMOSPHERE",
    content: "A fragile layer of gas, barely 100km thick, protects us from the void. Without it, silence and cold would reclaim the surface.",
    details: "Our atmosphere is a mixture of nitrogen (78%), oxygen (21%), and trace gases. The Troposphere holds our weather. The Stratosphere holds the ozone layer. This chaotic fluid dynamic system shields us from solar radiation and meteors.",
    stats: { "Nitrogen": "78%", "Oxygen": "21%", "Karman Line": "100 km" },
    align: "center",
    cameraPos: { x: 0, y: 1.5, z: 2.8 },
    targetRot: { x: 0.2, y: 4.5, z: 0 }
  },
  {
    id: 5,
    title: "Tectonic Drift",
    subtitle: "GEOLOGY",
    content: "The ground beneath us is constantly moving. Plates collide, creating mountains and tearing continents apart over eons.",
    details: "Earth's crust is fragmented into tectonic plates that float on the semi-molten mantle. Their interactions cause earthquakes, volcanoes, and the drift of continents. This geological recycling is crucial for regulating the planet's carbon cycle.",
    stats: { "Major Plates": "7", "Movement": "2-10 cm/yr", "Core Temp": "5,400°C" },
    align: "left",
    cameraPos: { x: -2.2, y: -0.8, z: 3.5 },
    targetRot: { x: -0.2, y: 5.5, z: -0.1 }
  },
  {
    id: 6,
    title: "The Biosphere",
    subtitle: "LIFE",
    content: "From the deepest trenches to the highest peaks, life adapts. Earth is a singular, breathing super-organism.",
    details: "The Biosphere is the global ecological system integrating all living beings and their relationships. According to the Gaia Hypothesis, life interacts with the inorganic surroundings to maintain conditions for life's survival.",
    stats: { "Species": "~8.7 Million", "Biomass": "550 Gt C", "Humans": "0.01%" },
    align: "right",
    cameraPos: { x: 2, y: 0.8, z: 3.8 },
    targetRot: { x: 0.1, y: 7.0, z: 0.05 }
  },
  {
    id: 7,
    title: "The Anthropocene",
    subtitle: "IMPACT",
    content: "Humanity has become a geological force. Our lights trace the outlines of civilization, visible even from the silence of space.",
    details: "We have entered a new proposed geological epoch where human activity is the dominant influence on climate and the environment. Urbanization, agriculture, and industrialization have permanently altered the stratigraphic record.",
    stats: { "Population": "8 Billion", "Urbanized": "56%", "CO2 Levels": "420 ppm" },
    align: "center",
    cameraPos: { x: 0, y: 0, z: 6.5 },
    targetRot: { x: 0, y: 9.0, z: 0 }
  },
  {
    id: 8,
    title: "Preservation",
    subtitle: "FUTURE",
    content: "There is no Planet B. The future of this oasis depends on the decisions we make today.",
    details: "Sustainability is not just about conservation; it's about survival. Transitioning to renewable energy, restoring biodiversity, and stabilizing the climate are the great challenges of our century.",
    stats: { "Goal": "Net Zero", "Deadline": "2050", "Hope": "Rising" },
    align: "center",
    cameraPos: { x: 0, y: 0, z: 4.5 },
    targetRot: { x: 0, y: 12.0, z: 0 }
  }
];

// --- Utilities ---
const loadScript = (src) => {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
};

const createStarTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');
  
  // Draw a glowy circle
  const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.2, 'rgba(255, 255, 255, 0.8)');
  grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.2)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 32);
  
  const texture = new THREE.CanvasTexture(canvas);
  return texture;
};

// --- Components ---

const MissionStatus = ({ onClose }) => {
  const [systemCheck, setSystemCheck] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSystemCheck(prev => (prev < 100 ? prev + 1 : 100));
    }, 20);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] modal-backdrop flex items-center justify-center p-4 animate-[fadeIn_0.3s_ease-out]">
      <div className="bg-black/80 border border-white/20 w-full max-w-4xl h-[80vh] rounded-3xl p-8 md:p-12 relative flex flex-col shadow-2xl overflow-hidden">
        
        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 pointer-events-none opacity-10" 
             style={{backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px'}}>
        </div>

        {/* Header */}
        <div className="flex justify-between items-start mb-12 relative z-10">
          <div>
            <h2 className="text-4xl font-bold font-mono tracking-tighter">MISSION STATUS</h2>
            <div className="text-blue-400 font-mono text-sm mt-2">ORBITAL STATION ALPHA-1</div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 font-mono h-full overflow-y-auto">
          
          {/* Col 1: Systems */}
          <div className="flex flex-col gap-6">
            <div className="border-l-2 border-blue-500 pl-4">
              <div className="text-xs text-gray-500 mb-1">SYSTEM INTEGRITY</div>
              <div className="text-3xl font-bold text-blue-400">{systemCheck}%</div>
            </div>
            <div className="border-l-2 border-green-500 pl-4">
              <div className="text-xs text-gray-500 mb-1">LIFE SUPPORT</div>
              <div className="text-xl font-bold text-green-400">NOMINAL</div>
            </div>
            <div className="border-l-2 border-yellow-500 pl-4">
              <div className="text-xs text-gray-500 mb-1">SOLAR FLUX</div>
              <div className="text-xl font-bold text-yellow-400">1361 W/m²</div>
            </div>
          </div>

          {/* Col 2: Telemetry */}
          <div className="col-span-1 md:col-span-2 bg-white/5 rounded-xl p-6">
            <h3 className="text-sm font-bold border-b border-white/10 pb-4 mb-4">LIVE TELEMETRY</h3>
            <div className="space-y-4 text-xs md:text-sm">
              <div className="flex justify-between">
                <span className="opacity-50">ROTATIONAL VELOCITY</span>
                <span className="font-bold">1,670 KM/H</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-50">ORBITAL DISTANCE</span>
                <span className="font-bold">149,600,000 KM</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-50">ATMOSPHERIC PRESSURE</span>
                <span className="font-bold">101.325 kPa</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-50">GLOBAL TEMP AVG</span>
                <span className="font-bold">14.9°C <span className="text-red-400">(+1.1°C)</span></span>
              </div>
              
              {/* Mock Chart Visualization */}
              <div className="mt-8 h-24 flex items-end gap-1">
                {[40, 60, 45, 70, 55, 80, 65, 90, 75, 50, 60, 70, 85, 60, 50, 40].map((h, i) => (
                  <div key={i} className="flex-1 bg-blue-500/50 hover:bg-blue-400 transition-colors" style={{height: `${h}%`}}></div>
                ))}
              </div>
              <div className="text-center text-[10px] opacity-50 mt-2">DATA STREAM BUFFER</div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

const DetailSidebar = ({ section, onClose }) => {
  if (!section) return null;

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm pointer-events-auto transition-opacity duration-500" onClick={onClose}></div>
      <div className="absolute top-0 right-0 h-full w-full md:w-[600px] bg-[#0a0a0a] border-l border-white/10 shadow-2xl p-8 md:p-12 pointer-events-auto flex flex-col animate-[slideIn_0.5s_cubic-bezier(0.16,1,0.3,1)]">
        <button onClick={onClose} className="self-end p-2 mb-8 hover:bg-white/10 rounded-full">
          <X size={24} />
        </button>

        <span className="text-blue-500 font-mono text-xs tracking-widest mb-4">DATA_STREAM_0{section.id} // EXPANDED</span>
        <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">{section.title}</h2>
        
        <p className="text-lg text-gray-300 leading-relaxed mb-12 font-light">
          {section.details}
        </p>

        <div className="grid grid-cols-2 gap-4 mb-12">
          {Object.entries(section.stats).map(([key, value]) => (
            <div key={key} className="bg-white/5 p-4 rounded-xl">
              <div className="text-xs text-gray-500 font-mono mb-1 uppercase">{key}</div>
              <div className="text-xl font-bold">{value}</div>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-8 border-t border-white/10">
          <button className="w-full py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors uppercase tracking-widest text-sm">
            Download Raw Dataset
          </button>
        </div>
      </div>
    </div>
  );
};

const Navigation = ({ onMissionClick }) => (
  <nav className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center mix-blend-difference text-white">
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 rounded-full border border-white flex items-center justify-center">
        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
      </div>
      <span className="font-bold tracking-widest text-sm font-sans">TERRA</span>
    </div>
    <div className="hidden md:flex gap-8 text-xs font-mono uppercase tracking-widest opacity-70">
      <span>Lat: 34.0522° N</span>
      <span>Long: 118.2437° W</span>
      <span>Vel: 107,000 km/h</span>
    </div>
    <button 
      onClick={onMissionClick}
      className="text-xs font-bold bg-white/10 backdrop-blur-md px-6 py-2 rounded-full hover:bg-white hover:text-black transition-all cursor-pointer z-50 pointer-events-auto"
    >
      MISSION STATUS
    </button>
  </nav>
);

const EarthScene = ({ setLoading, gsapLoaded }) => {
  const mountRef = useRef(null);
  const earthRef = useRef(null);
  const cloudsRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);

  useEffect(() => {
    if (!gsapLoaded) return;

    // Scene Setup
    const scene = new THREE.Scene();
    // FORCE BLACK BACKGROUND
    scene.background = new THREE.Color(0x000000); 
    sceneRef.current = scene;
    
    // Fog for depth
    scene.fog = new THREE.FogExp2(0x000000, 0.02);

    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 0, 5); // Initial position
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false }); // Disable alpha to prevent white bleed
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mountRef.current.appendChild(renderer.domElement);

    // --- Textures ---
    const textureLoader = new THREE.TextureLoader();
    const earthMap = textureLoader.load('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg');
    const bumpMap = textureLoader.load('https://unpkg.com/three-globe/example/img/earth-topology.png');
    const cloudMap = textureLoader.load('https://unpkg.com/three-globe/example/img/earth-clouds.png');
    
    // --- Earth Mesh ---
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

    // --- Clouds Mesh ---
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

    // --- Atmosphere ---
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

    // --- Stars ---
    // Create soft star texture
    const starTexture = createStarTexture();

    const starGeometry = new THREE.BufferGeometry();
    const starMaterial = new THREE.PointsMaterial({
      color: 0xffffff, 
      size: 0.4, // Adjusted size for texture
      transparent: true, 
      opacity: 0.9,
      map: starTexture, // Apply soft texture
      alphaTest: 0.1,
      sizeAttenuation: true,
      depthWrite: false // Fix z-fighting
    });
    const starVertices = [];
    for(let i=0; i<4000; i++) {
      const x = (Math.random() - 0.5) * 80;
      const y = (Math.random() - 0.5) * 80;
      const z = (Math.random() - 0.5) * 80;
      // Exclude center zone
      if(Math.abs(x) < 5 && Math.abs(y) < 5 && Math.abs(z) < 5) continue;
      starVertices.push(x,y,z);
    }
    starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    // --- Lighting ---
    const ambientLight = new THREE.AmbientLight(0x333333);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 1.5);
    sunLight.position.set(5, 3, 5);
    scene.add(sunLight);

    const pointLight = new THREE.PointLight(0x4444ff, 0.5);
    pointLight.position.set(-5, -2, -5);
    scene.add(pointLight);

    // --- Animation Loop ---
    const clock = new THREE.Clock();
    const animate = () => {
      requestAnimationFrame(animate);
      if (earthRef.current) earthRef.current.rotation.y += 0.0002;
      if (cloudsRef.current) cloudsRef.current.rotation.y += 0.0003;
      if (stars) stars.rotation.y -= 0.0001;
      renderer.render(scene, camera);
    };

    setTimeout(() => {
      setLoading(false);
      animate();
    }, 1000);

    // --- GSAP Master Timeline ---
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);

      const masterTimeline = window.gsap.timeline({
        scrollTrigger: {
          trigger: "main",
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        }
      });

      sections.forEach((section, index) => {
        if (index === 0) return; // Skip first (initial position)

        // Move Camera
        masterTimeline.to(camera.position, {
          x: section.cameraPos.x,
          y: section.cameraPos.y,
          z: section.cameraPos.z,
          ease: "power1.inOut"
        }, index - 1);

        // Rotate Earth
        masterTimeline.to(earth.rotation, {
          y: section.targetRot.y,
          x: section.targetRot.x,
          z: section.targetRot.z,
          ease: "power1.inOut"
        }, index - 1);
      });
    }

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if(mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      if(window.ScrollTrigger) {
         window.ScrollTrigger.getAll().forEach(t => t.kill());
      }
    };
  }, [gsapLoaded]);

  return <div id="canvas-container" ref={mountRef} />;
};

const Section = ({ data, onDetailClick, gsapLoaded }) => {
  const alignClass = {
    left: "items-start text-left md:pl-24",
    center: "items-center text-center",
    right: "items-end text-right md:pr-24"
  }[data.align];

  useEffect(() => {
    if (!gsapLoaded || !window.gsap || !window.ScrollTrigger) return;

    window.gsap.fromTo(`.text-content-${data.id}`, 
      { 
        y: 100, 
        opacity: 0, 
        filter: "blur(10px)" 
      },
      {
        y: 0, 
        opacity: 1, 
        filter: "blur(0px)",
        duration: 1.2, 
        ease: "power3.out", 
        scrollTrigger: {
          trigger: `#section-${data.id}`,
          start: "top 75%", 
          toggleActions: "play none none reverse"
        }
      }
    );
  }, [data.id, gsapLoaded]);

  return (
    <section id={`section-${data.id}`} className={`min-h-screen w-full flex flex-col justify-center px-6 md:px-12 relative z-10 pointer-events-none ${alignClass}`}>
      <div className={`text-content-${data.id} max-w-xl pointer-events-auto opacity-0`}>
        <div className="flex flex-col gap-3 mb-6">
          <span className="text-blue-400 font-medium tracking-wider text-xs uppercase">{data.subtitle}</span>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight text-white drop-shadow-lg">{data.title}</h2>
        </div>
        
        <div className={`liquid-card p-10 ${data.align === 'right' ? 'ml-auto' : ''}`}>
          <p className="text-lg md:text-xl text-gray-200 font-normal leading-relaxed">
            {data.content}
          </p>
          <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center">
            <span className="text-xs text-white/50 font-mono">DATA_STREAM_0{data.id}</span>
            <button 
              onClick={() => onDetailClick(data)}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors group"
            >
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

const LoadingScreen = ({ visible }) => (
  <div className={`loader ${!visible ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
    <div className="text-center">
      <div className="text-6xl font-bold mb-4 tracking-tighter">TERRA</div>
      <div className="w-48 h-1 bg-gray-800 rounded-full overflow-hidden">
        <div className="h-full bg-blue-500 animate-[loading_1.5s_ease-in-out_infinite]"></div>
      </div>
    </div>
  </div>
);

// --- Main App Component ---
export default function App() {
  const [loading, setLoading] = useState(true);
  const [missionModalOpen, setMissionModalOpen] = useState(false);
  const [selectedSection, setSelectedSection] = useState(null);
  const [gsapLoaded, setGsapLoaded] = useState(false);

  useEffect(() => {
    // Dynamic Script Loading for GSAP to avoid build errors in no-package environments
    const loadGSAP = async () => {
      try {
        await loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js");
        await loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js");
        setGsapLoaded(true);
      } catch (error) {
        console.error("Failed to load GSAP", error);
      }
    };
    loadGSAP();

    document.body.style.overflow = (missionModalOpen || selectedSection) ? 'hidden' : 'auto';
  }, [missionModalOpen, selectedSection]);

  return (
    <div className="relative">
      <GlobalStyles />
      <LoadingScreen visible={loading} />
      <Navigation onMissionClick={() => setMissionModalOpen(true)} />
      
      {/* Modals */}
      {missionModalOpen && <MissionStatus onClose={() => setMissionModalOpen(false)} />}
      {selectedSection && <DetailSidebar section={selectedSection} onClose={() => setSelectedSection(null)} />}

      <EarthScene setLoading={setLoading} gsapLoaded={gsapLoaded} />
      
      <main>
        {sections.map(section => (
          <Section 
            key={section.id} 
            data={section} 
            onDetailClick={setSelectedSection}
            gsapLoaded={gsapLoaded}
          />
        ))}
      </main>

      {/* Footer */}
      <footer className="bg-black relative z-20 pt-24 pb-12 px-6 md:px-12 border-t border-white/10 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-bold text-white/[0.02] pointer-events-none select-none whitespace-nowrap tracking-tighter">
          TERRA
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
            <div>
              <h2 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 leading-[0.9]">
                PRESERVE<br/><span className="text-blue-500">THE BLUE DOT.</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-md leading-relaxed">
                Our mission is to visualize the fragility of our home. Join 20 million others in the global preservation initiative.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <button className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-blue-500 hover:text-white hover:scale-105 transition-all duration-300">
                  JOIN INITIATIVE
                </button>
              </div>
            </div>
            
            <div className="liquid-card p-10 flex flex-col justify-between min-h-[300px] hover:transform hover:scale-[1.02] transition-transform duration-500">
               <div>
                 <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xs font-mono text-blue-400 tracking-widest uppercase">Latest Transmission</h3>
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                 </div>
                 <p className="text-2xl font-light leading-snug text-white">"The climate crisis is not a distant threat. It is happening now. The data is clear, the science is irrefutable."</p>
               </div>
               <div className="flex items-center gap-4 mt-8 pt-8 border-t border-white/5">
                 <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-blue-500 hover:text-white transition-colors cursor-pointer">
                    <Play size={20} className="ml-1" />
                 </div>
                 <div>
                   <div className="text-sm font-bold">Briefing #804</div>
                   <div className="text-xs font-mono opacity-60">Dr. Sarah Jensen • 02:14</div>
                 </div>
               </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center mt-20 pt-8 border-t border-white/5 text-[10px] md:text-xs text-gray-600 font-mono tracking-widest">
             <div className="flex gap-8 mb-4 md:mb-0">
               <a href="#" className="hover:text-white transition-colors">PRIVACY POLICY</a>
               <a href="#" className="hover:text-white transition-colors">TERMS OF SERVICE</a>
             </div>
             <div className="text-right">
               © 2024 TERRA INITIATIVE. ALL SYSTEMS NOMINAL.
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
}