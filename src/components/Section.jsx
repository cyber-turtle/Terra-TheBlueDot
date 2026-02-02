import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Section = ({ data, onDetailClick }) => {
    const alignClass = {
        left: "items-start text-left md:pl-24",
        center: "items-center text-center",
        right: "items-end text-right md:pr-24"
    }[data.align];

    useEffect(() => {
        // Match world.jsx exact animation parameters and targeting
        gsap.fromTo(`.text-content-${data.id}`, 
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
    }, [data.id]);

    return (
        <section id={`section-${data.id}`} className={`min-h-screen w-full flex flex-col justify-center px-6 md:px-12 relative z-10 pointer-events-none ${alignClass}`}>
            <div className={`max-w-xl pointer-events-auto`}>
                <div className={`text-content-${data.id} flex flex-col gap-3 mb-6 opacity-0`}>
                    <span className="text-blue-400 font-medium tracking-wider text-xs uppercase">{data.subtitle}</span>
                    <h2 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight text-white drop-shadow-lg">{data.title}</h2>
                </div>
                
                <div className={`text-content-${data.id} liquid-card p-10 ${data.align === 'right' ? 'ml-auto' : ''} opacity-0`}>
                    <p className="text-lg md:text-xl text-gray-200 font-normal leading-relaxed">
                        {data.content}
                    </p>
                    <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center">
                        <span className="text-xs text-white/50 font-mono">DATA_STREAM_0{data.id}</span>
                        <button 
                            onClick={() => onDetailClick(data)}
                            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors group"
                        >
                            <svg className="group-hover:translate-x-0.5 transition-transform" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7"/>
                            </svg>
                        </button>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Section;
