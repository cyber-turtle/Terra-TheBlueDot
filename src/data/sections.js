const currentYear = new Date().getFullYear();
const yearsSince2024 = currentYear - 2024;
const co2Level = Math.round(422 + (yearsSince2024 * 2.5));
const population = (8.1 + (yearsSince2024 * 0.073)).toFixed(1);

export const sections = [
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
        stats: { "Population": `${population} Billion`, "Urbanized": "56%", "CO2 Levels": `${co2Level} ppm` },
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
