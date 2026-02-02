import { useState, useEffect } from 'react';

const MissionStatus = ({ onClose }) => {
    const [isClosing, setIsClosing] = useState(false);
    const [systemCheck, setSystemCheck] = useState(0);
    
    useEffect(() => {
        const interval = setInterval(() => {
            setSystemCheck(prev => (prev < 100 ? prev + 1 : 100));
        }, 20);
        return () => clearInterval(interval);
    }, []);

    const handleClose = () => {
        setIsClosing(true);
    };

    const onAnimationEnd = () => {
        if (isClosing) {
            onClose();
        }
    };

    return (
        <div 
            className={`fixed inset-0 z-[100] modal-backdrop flex items-center justify-center p-4 ${isClosing ? 'animate-[fadeOut_0.3s_ease-in_forwards]' : 'animate-[fadeIn_0.3s_ease-out]'}`}
            onAnimationEnd={onAnimationEnd}
        >
            <div className="bg-black/80 border border-white/20 w-full max-w-4xl h-[80vh] rounded-3xl p-8 md:p-12 relative flex flex-col shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
                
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
                    <button onClick={handleClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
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
                                <span className="font-bold">14.9°C <span className="text-red-400">(+{Math.max(1.1, (1.1 + ((new Date().getFullYear() - 2024) * 0.02))).toFixed(1)}°C)</span></span>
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

export default MissionStatus;
