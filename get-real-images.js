import https from 'https';
import fs from 'fs';

// Direct NASA/Wikimedia image URLs
const images = [
    {
        name: 'Great Barrier Reef',
        url: 'https://eoimages.gsfc.nasa.gov/images/imagerecords/3000/3401/GreatBarrierReef.A2000239.0105.250m.jpg',
        dest: 'public/images/biodiversity.jpg'
    },
    {
        name: 'ISS Solar Arrays',
        url: 'https://eoimages.gsfc.nasa.gov/images/imagerecords/79000/79679/iss043e089913_lrg.jpg',
        dest: 'public/images/renewable-energy.jpg'
    }
];

function download(url, dest, name) {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        
        console.log(`Downloading ${name}...`);
        
        https.get(url, {headers: {'User-Agent': 'Mozilla/5.0'}}, (response) => {
            if (response.statusCode === 301 || response.statusCode === 302) {
                file.close();
                fs.unlinkSync(dest);
                return download(response.headers.location, dest, name).then(resolve).catch(reject);
            }
            
            if (response.statusCode !== 200) {
                file.close();
                fs.unlinkSync(dest);
                return reject(new Error(`HTTP ${response.statusCode}`));
            }
            
            response.pipe(file);
            
            file.on('finish', () => {
                file.close();
                const size = fs.statSync(dest).size;
                console.log(`✓ ${name}: ${(size/1024).toFixed(0)} KB`);
                resolve();
            });
            
            file.on('error', (err) => {
                fs.unlinkSync(dest);
                reject(err);
            });
        }).on('error', (err) => {
            file.close();
            fs.unlinkSync(dest);
            reject(err);
        });
    });
}

(async () => {
    for (const img of images) {
        try {
            await download(img.url, img.dest, img.name);
        } catch (err) {
            console.error(`✗ ${img.name}: ${err.message}`);
        }
    }
})();
