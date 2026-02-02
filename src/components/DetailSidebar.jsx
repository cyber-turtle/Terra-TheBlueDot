import { useState, useEffect } from 'react';

const DetailSidebar = ({ section, onClose }) => {
    const [isClosing, setIsClosing] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);
    const [showImageModal, setShowImageModal] = useState(false);

    if (!section) return null;

    const handleClose = () => {
        setIsClosing(true);
    };

    const onAnimationEnd = () => {
        if (isClosing) {
            onClose();
        }
    };

    // Reset image loaded state when section changes
    useEffect(() => {
        setImageLoaded(false);
    }, [section.id]);

    const getDetailedContent = (id) => {
        const baseUrl = import.meta.env.BASE_URL;
        
        // Dynamic Data Calculations
        const currentYear = new Date().getFullYear();
        const yearsSince2024 = currentYear - 2024;
        const co2Level = Math.round(422 + (yearsSince2024 * 2.5));
        const population = (8.1 + (yearsSince2024 * 0.073)).toFixed(1);
        const tempRise = (1.1 + (yearsSince2024 * 0.02)).toFixed(1);
        
        const contentMap = {
            1: {
                image: `${baseUrl}images/blue-marble.jpg`,
                content: "The Blue Marble photograph, captured on December 7, 1972, by the crew of Apollo 17, fundamentally transformed human consciousness. Astronauts Jack Schmitt, Eugene Cernan, and Ronald Evans were 29,000 kilometers from Earth when they photographed our planet fully illuminated by the Sun—the first time humanity witnessed Earth as a complete, radiant sphere against the cosmic void.\n\nThis iconic image reveals Earth's profound isolation: a fragile blue oasis suspended in infinite darkness. The phenomenon astronauts experience when viewing Earth from space—called the Overview Effect—triggers a cognitive shift, dissolving national boundaries and revealing the planet as a unified, vulnerable system. As astronaut Frank White described, 'You see the Earth as it really is—a small, fragile ball of life hanging in the void.'\n\nThe photograph captures Africa and the Arabian Peninsula bathed in sunlight, with Antarctica's ice sheets gleaming at the bottom. Swirling white cyclonic systems paint the atmosphere, while the deep cobalt blue of Earth's oceans—containing 1.335 billion cubic kilometers of water—creates the 'blue marble' effect. This single image became a catalyst for the environmental movement and remains NASA's most reproduced photograph in history."
            },
            2: {
                image: `${baseUrl}images/fossil.jpg`,
                content: "Earth's 4.54-billion-year chronicle is etched in stone, a testament to relentless transformation. Born from the gravitational collapse of a solar nebula, our planet began as an incandescent sphere of molten silicate, bombarded by planetesimals in a violent cosmic ballet called the Late Heavy Bombardment.\n\nThe Hadean Eon (4.6–4.0 Ga) was Earth's inferno period—magma oceans beneath a sky poisoned with methane and ammonia. As the planet cooled, water vapor condensed into the first oceans around 4.4 billion years ago. The earliest evidence of life—stromatolite fossils in Western Australia—dates to 3.7 billion years ago, proof that microorganisms emerged mere millions of years after oceans formed.\n\nThe Great Oxidation Event (2.4 Ga) was Earth's first environmental catastrophe and greatest revolution. Cyanobacteria began photosynthesizing, pumping toxic oxygen into the atmosphere and causing the extinction of anaerobic organisms. Yet this 'oxygen holocaust' paved the way for complex multicellular life. The Cambrian Explosion (541 Ma) saw biodiversity skyrocket. Dinosaurs ruled for 165 million years before their abrupt extinction 66 million years ago. We humans have existed for merely 300,000 years—a geological eyeblink."
            },
            3: {
                image: `${baseUrl}images/ocean-currents.jpg`,
                content: "Earth's oceans are the planet's lifeblood—covering 361 million square kilometers (71% of the surface) and containing 97% of all water. Far from static reservoirs, these interconnected basins drive global climate through a complex thermohaline circulation system called the Global Ocean Conveyor Belt, distributing heat and nutrients across 14,000 kilometers in a journey lasting 1,000 years.\n\nNASA satellites and NOAA buoys track this massive conveyor: warm surface currents like the Gulf Stream carry tropical heat northward at speeds up to 2.5 meters per second, while cold deep-water currents sink at the poles and creep along the ocean floor. This circulation regulates planetary temperature—without it, Europe would be as cold as Siberia. The ocean has absorbed 90% of excess heat from climate change since the 1970s, acting as Earth's thermal buffer.\n\nYet we've explored less than 5% of the ocean floor. The Mariana Trench plunges 10,994 meters deep—deeper than Everest is tall. Hydrothermal vents spew superheated water at 400°C, supporting bizarre chemosynthetic ecosystems that thrive without sunlight. NOAA estimates that 91% of ocean species remain undiscovered. The ocean produces 50% of Earth's oxygen, absorbs 30% of human CO2 emissions, and remains our planet's greatest mystery."
            },
            4: {
                image: `${baseUrl}images/atmosphere-layers.jpg`,
                content: "Earth's atmosphere is an impossibly thin veil separating life from oblivion. If our planet were a basketball, the breathable atmosphere would be thinner than a sheet of paper. This gossamer shell of nitrogen (78%), oxygen (21%), and trace gases extends barely 100 kilometers before surrendering to the vacuum of space at the Kármán line.\n\nNASA research divides the atmosphere into five distinct layers: The Troposphere (0-12 km) contains all weather and 75% of atmospheric mass. The Stratosphere (12-50 km) houses the ozone layer—a shield of O₃ molecules absorbing lethal ultraviolet radiation. The Mesosphere (50-85 km) is where meteors incinerate in brilliant streaks. The Thermosphere (85-600 km) witnesses auroras—charged solar particles colliding with oxygen and nitrogen to paint the sky green and red. Finally, the Exosphere fades into darkness.\n\nThis fragile atmospheric chemistry took billions of years to achieve. The greenhouse effect—caused by CO₂, methane, and water vapor—keeps Earth at a habitable 15°C average. Without it, we'd freeze at -18°C. But human fossil fuel combustion has increased CO₂ from 280 ppm to 420 ppm in just 200 years, destabilizing the climate system. The JWST and ISS constantly monitor this delicate balance from above."
            },
            5: {
                image: `${baseUrl}images/volcano.jpg`,
                content: "Beneath our feet, Earth is alive. The seemingly solid ground is fragmented into seven major and dozens of minor tectonic plates, floating on the asthenosphere—a layer of semi-molten rock that flows like taffy over geological timescales. GPS satellites confirm these plates drift at 2-10 centimeters per year, roughly the speed fingernails grow, yet this glacial movement reshapes continents and builds mountains.\n\nWhen the Indian Plate collides with the Eurasian Plate, the Himalayas rise—still growing 5 millimeters annually. When plates diverge, magma wells up to form new oceanic crust at mid-ocean ridges. The Ring of Fire—a 40,000-kilometer arc around the Pacific—hosts 75% of Earth's active volcanoes and 90% of earthquakes. NASA's Sentinel satellites monitor volcanic plumes and ground deformation in real-time.\n\nThis tectonic recycling is life's thermostat. Subduction zones drag carbon-rich rocks into the mantle, regulating atmospheric CO₂ over millions of years. Volcanic eruptions release this carbon back into the atmosphere. Without plate tectonics, Earth would resemble Venus—a runaway greenhouse hell at 462°C with 92 bars of CO₂ pressure. Volcanoes are not disasters; they are Earth's climate control system, preventing our planet from freezing or boiling."
            },
            6: {
                image: `${baseUrl}images/biodiversity.jpg`,
                content: "The biosphere—Earth's integrated web of life—spans from 11 kilometers deep in the Mariana Trench to 15 kilometers high in the atmosphere. Life has colonized every conceivable niche: extremophiles thrive in boiling hydrothermal vents, tardigrades survive the vacuum of space, bacteria live kilometers beneath the ice of Antarctica. This resilience masks a terrifying fragility.\n\nScientists estimate 8.7 million species exist, yet only 1.2 million are cataloged. Each species represents millions of years of evolution, playing irreplaceable roles in ecosystems. But Earth has endured five mass extinctions—catastrophic die-offs erasing over 75% of species. The 'Big Five' include: the Ordovician (443 Ma, 86% extinction), Devonian (375 Ma, 75%), Permian (252 Ma, 96%—'The Great Dying'), Triassic (201 Ma, 80%), and the Cretaceous-Paleogene (66 Ma, 76%—asteroid impact that killed the dinosaurs).\n\nWe now face the Sixth Mass Extinction—the Holocene/Anthropocene extinction. Current extinction rates are 1,000 times the natural background rate. Over 28,000 species are threatened. We've lost 68% of wildlife populations since 1970. Habitat destruction, climate change, pollution, and overexploitation are the causes—and unlike the K-T asteroid, we are the asteroid. NASA's Earth Observatory documents vanishing rainforests, bleached coral reefs, and collapsing ice sheets in real-time. The biosphere's diversity is evaporating before our eyes."
            },
            7: {
                image: `${baseUrl}images/climate-change.jpg`,
                content: `Welcome to the Anthropocene—the epoch where humanity became a geological force. Since the Industrial Revolution in 1760, human activity has inscribed permanent markers in Earth's stratigraphic record: radioactive isotopes from nuclear tests, plastics in ocean sediments, and a carbon spike visible in ice cores. NASA's Suomi NPP satellite captures Earth at night—a web of electric light tracing megacities like neural networks across dark continents.\n\nOver ${population} billion humans now inhabit Earth, with 56% urbanized. Cities like Tokyo, Delhi, and Shanghai glow like stars from orbit. This unprecedented urbanization has converted forests, grasslands, and wetlands into concrete and asphalt. Agriculture consumes 50% of habitable land. We've moved more sediment through mining and construction than all rivers combined.\n\nClimate change is the Anthropocene's defining crisis. Pre-industrial CO₂ levels held steady at 280 ppm for 10,000 years. Today: ${co2Level} ppm—the highest in 3 million years. Global temperatures have risen ${tempRise}°C, triggering accelerating ice melt (Greenland loses 280 billion tons annually), sea level rise (3.4 mm/year), and extreme weather amplification. NASA's GRACE satellites measure groundwater depletion; MODIS tracks wildfires; ICESat-2 monitors vanishing ice sheets. The data is irrefutable: human civilization has become Earth's dominant evolutionary pressure.`
            },
            8: {
                image: `${baseUrl}images/renewable-energy.jpg`,
                content: "There is no Planet B. Earth is the only known harbor of life in a cold, indifferent universe. Our future hinges on decisions made in this decade. The IPCC warns that limiting warming to 1.5°C requires halving global emissions by 2030 and reaching net-zero by 2050—a monumental task requiring the complete transformation of energy, transportation, agriculture, and industry.\n\nHope exists. Renewable energy has reached a tipping point: solar photovoltaic costs have plummeted 90% since 2010, and wind power now competes directly with fossil fuels. NASA's Parker Solar Probe studies the Sun's corona to improve solar energy capture on Earth. Electric vehicles, battery breakthroughs, and green hydrogen promise decarbonized transport. Reforestation can sequester 205 gigatons of carbon; regenerative agriculture restores soil health while feeding billions.\n\nThe concept of Planetary Boundaries defines safe operating limits for nine Earth systems: climate change, biodiversity loss, nitrogen/phosphorus cycles, ocean acidification, freshwater use, land use, ozone depletion, atmospheric aerosols, and chemical pollution. We've already transgressed four boundaries. Yet humanity has solved existential crises before—we closed the ozone hole, banned lead, and eradicated smallpox. The International Space Station, visible as a moving star, reminds us that 8 billion minds can achieve the impossible. Sustainability isn't idealism; it's survival. And survival is non-negotiable."
            }
        };
        return contentMap[id] || { image: "", content: "" };
    };

    const detailedContent = getDetailedContent(section.id);

    return (
        <>
            <div className="fixed inset-0 z-[100] pointer-events-none">
                <div 
                    className={`absolute inset-0 bg-black/50 backdrop-blur-sm pointer-events-auto transition-opacity duration-500 ${isClosing ? 'animate-[fadeOut_0.3s_ease-in_forwards]' : 'animate-[fadeIn_0.5s_ease-out]'}`} 
                    onClick={handleClose}
                ></div>
                <div 
                    className={`detail-sidebar absolute top-0 right-0 h-full w-full md:w-[700px] bg-[#0a0a0a] border-l border-white/10 shadow-2xl pointer-events-auto flex flex-col ${isClosing ? 'animate-[slideOut_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards]' : 'animate-[slideIn_0.5s_cubic-bezier(0.16,1,0.3,1)]'}`}
                    onAnimationEnd={onAnimationEnd}
                >
                    <div className="flex justify-between items-center p-8 border-b border-white/10">
                        <span className="text-blue-500 font-mono text-xs tracking-widest">DATA_STREAM_0{section.id} // EXPANDED</span>
                        <button onClick={handleClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-8">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">{section.title}</h2>
                        
                        {detailedContent.image && (
                            <div className="mb-8 relative group">
                                {/* Loading spinner */}
                                {!imageLoaded && (
                                    <div className="absolute inset-0 flex items-center justify-center bg-white/5 rounded-xl">
                                        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                                    </div>
                                )}
                                
                                {/* Image */}
                                <img 
                                    src={detailedContent.image} 
                                    alt={section.title}
                                    className={`w-full h-64 object-cover rounded-xl cursor-pointer transition-all duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'} hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/20`}
                                    onClick={() => setShowImageModal(true)}
                                    onLoad={() => setImageLoaded(true)}
                                    loading="lazy"
                                />
                                
                                {/* Click indicator */}
                                {imageLoaded && (
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-xl bg-black/20">
                                        <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
                                            </svg>
                                            <span className="text-sm font-medium text-gray-900">Click to expand</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        <div className="grid grid-cols-2 gap-4 mb-8">
                            {Object.entries(section.stats).map(([key, value]) => (
                                <div key={key} className="bg-white/5 p-4 rounded-xl hover:bg-white/10 transition-colors">
                                    <div className="text-xs text-gray-500 font-mono mb-1 uppercase">{key}</div>
                                    <div className="text-xl font-bold">{value}</div>
                                </div>
                            ))}
                        </div>

                        <div className="prose prose-invert max-w-none">
                            {detailedContent.content.split('\n\n').map((paragraph, index) => (
                                <p key={index} className="text-gray-300 leading-relaxed mb-6 font-light">
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Full-screen Image Modal */}
            {showImageModal && (
                <div 
                    className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 animate-[fadeIn_0.3s_ease-out]"
                    onClick={() => setShowImageModal(false)}
                >
                    <button 
                        onClick={() => setShowImageModal(false)}
                        className="absolute top-4 right-4 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors z-10"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                            <path d="M18 6L6 18M6 6l12 12"/>
                        </svg>
                    </button>
                    
                    <img 
                        src={detailedContent.image}
                        alt={section.title}
                        className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    />
                    
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full">
                        <p className="text-white font-medium">{section.title}</p>
                    </div>
                </div>
            )}
        </>
    );
};

export default DetailSidebar;
