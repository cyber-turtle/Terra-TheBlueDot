import https from 'https';
import fs from 'fs';

// Real working direct NASA/Wikimedia URLs
const images = [
    {
        name: 'Great Barrier Reef (NASA MISR)',
        url: 'https://images-assets.nasa.gov/image/PIA03401/PIA03401~orig.jpg',
        dest: 'public/images/biodiversity.jpg'
    },
    {
        name: 'ISS Solar Arrays',
        url: 'https://images-assets.nasa.gov/image/iss046e006816/iss046e006816~orig.jpg',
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
