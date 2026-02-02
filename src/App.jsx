import { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './components/Navigation';
import MissionStatus from './components/MissionStatus';
import DetailSidebar from './components/DetailSidebar';
import EarthScene from './components/EarthScene';
import Section from './components/Section';
import LoadingScreen from './components/LoadingScreen';
import { sections } from './data/sections';

// Register GSAP globally
gsap.registerPlugin(ScrollTrigger);

const App = () => {
    const [loadingProgress, setLoadingProgress] = useState(0);
    // Loading is complete when progress hits 100
    const loading = loadingProgress < 100;
    
    const [missionModalOpen, setMissionModalOpen] = useState(false);
    const [selectedSection, setSelectedSection] = useState(null);

    // Handle scroll locking when modals are open
    useEffect(() => {
        document.body.style.overflow = (missionModalOpen || selectedSection) ? 'hidden' : 'auto';
    }, [missionModalOpen, selectedSection]);

    return (
        <div className="relative min-h-screen">
            <LoadingScreen visible={loading} progress={loadingProgress} />
            <Navigation onMissionClick={() => setMissionModalOpen(true)} />
            
            {/* Modals */}
            {missionModalOpen && <MissionStatus onClose={() => setMissionModalOpen(false)} />}
            {selectedSection && <DetailSidebar section={selectedSection} onClose={() => setSelectedSection(null)} />}

            <EarthScene onProgress={setLoadingProgress} />
            
            <main id="scroll-wrapper">
                {sections.map(section => (
                    <Section 
                        key={section.id} 
                        data={section} 
                        onDetailClick={setSelectedSection}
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
                        
                        <div className="liquid-card p-6 hover:transform hover:scale-[1.02] transition-transform duration-500">
                           <div className="mb-4">
                                <h3 className="text-xs font-mono text-blue-400 tracking-widest uppercase">Earth Conservation</h3>
                           </div>
                           <div className="aspect-video rounded-lg overflow-hidden mb-4">
                               <iframe 
                                   width="100%" 
                                   height="100%" 
                                   src="https://www.youtube.com/embed/HCDVN7DCzYE?si=abc123&controls=0" 
                                   title="Earth Conservation - Our Blue Planet" 
                                   frameBorder="0" 
                                   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                                   referrerPolicy="strict-origin-when-cross-origin" 
                                   allowFullScreen
                               ></iframe>
                           </div>
                           <p className="text-sm text-gray-400 text-center font-light">Let's work together to preserve the blue dot</p>
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row justify-between items-center mt-20 pt-8 border-t border-white/5 text-[10px] md:text-xs text-gray-600 font-mono tracking-widest">
                         <div className="flex gap-8 mb-4 md:mb-0">
                             <a href="#" className="hover:text-white transition-colors">PRIVACY POLICY</a>
                             <a href="#" className="hover:text-white transition-colors">TERMS OF SERVICE</a>
                         </div>
                         <div className="text-right">
                             © {new Date().getFullYear()} TERRA INITIATIVE. ALL SYSTEMS NOMINAL.
                         </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default App;
