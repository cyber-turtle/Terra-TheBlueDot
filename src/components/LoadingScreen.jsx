
const LoadingScreen = ({ visible, progress }) => (
    <div className={`loader ${!visible ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        <div className="text-center font-mono">
             <div className="text-6xl font-bold mb-4 tracking-tighter font-display">TERRA</div>
             <div className="w-64 h-1 bg-gray-800/50 rounded-full overflow-hidden mb-2">
                 <div 
                     className="h-full bg-blue-500 transition-all duration-300 ease-out"
                     style={{ width: `${progress}%` }}
                 ></div>
             </div>
             <div className="text-xs text-blue-500 tracking-widest">{Math.round(progress)}% SYSTEM INITIALIZATION</div>
        </div>
    </div>
);

export default LoadingScreen;
