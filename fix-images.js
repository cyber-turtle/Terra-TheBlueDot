import fs from 'fs';
import https from 'https';

const images = [
    {
        url: 'https://photojournal.jpl.nasa.gov/jpeg/PIA03401.jpg',
        dest: 'public/images/biodiversity.jpg',
        name: 'Great Barrier Reef'
    },
    {
        url: 'https://eoimages.gsfc.nasa.gov/images/imagerecords/144000/144898/ISS043-E-89913_lrg.jpg',
        dest: 'public/images/renewable-energy.jpg',
        name: 'ISS Solar Arrays'
    }
];

const download = (url, dest, name) => {
    return new Promise((resolve, reject) => {
        const options = {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
        };

        console.log(`Downloading ${name} from ${url}`);

        https.get(url, options, (response) => {
            if (response.statusCode === 301 || response.statusCode === 302) {
                console.log(`Redirecting...`);
                download(response.headers.location, dest, name).then(resolve).catch(reject);
                return;
            }
            
            if (response.statusCode !== 200) {
                reject(new Error(`Failed: ${response.statusCode} for ${url}`));
                return;
            }

            const file = fs.createWriteStream(dest);
            response.pipe(file);
            
            file.on('finish', () => {
                file.close();
                const stats = fs.statSync(dest);
                console.log(`✓ Downloaded ${name}: ${stats.size} bytes`);
                resolve();
            });
            
            file.on('error', (err) => {
                fs.unlink(dest, () => {});
                reject(err);
            });
        }).on('error', (err) => {
            reject(err);
        });
    });
};

async function downloadAll() {
    for (const img of images) {
        try {
            await download(img.url, img.dest, img.name);
        } catch (error) {
            console.error(`✗ Error downloading ${img.name}:`, error.message);
        }
    }
}

downloadAll();
