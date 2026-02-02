
const Navigation = ({ onMissionClick }) => (
    <nav className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center mix-blend-difference text-white">
        <div className="flex items-center gap-2">
            <img src={`${import.meta.env.BASE_URL}favicon.png`} alt="Terra Logo" className="w-8 h-8" />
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

export default Navigation;
