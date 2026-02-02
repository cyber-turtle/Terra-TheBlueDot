import https from 'https';
import fs from 'fs';

// Wikimedia Commons direct file URLs for ISS solar panels
const urls = [
    {
        name: 'ISS Blue Solar Arrays',
        url: 'https://upload.wikimedia.org/wikipedia/commons/f/f2/ISS-46_Blue_solar_arrays.jpg'
    },
    {
        name: 'ISS Solar Panels',
        url: 'https://upload.wikimedia.org/wikipedia/commons/0/04/STS-117_-_Solar_panels.jpg'
    },
    {
        name: 'ISS Solar Array Wing',
        url: 'https://upload.wikimedia.org/wikipedia/commons/9/95/ISS_Solar_Arrays_%28PD%29.jpg'
    }
];

const dest = 'public/images/renewable-energy.jpg';

function download(url, name) {
    return new Promise((resolve, reject) => {
        https.get(url, {headers: {'User-Agent': 'Mozilla/5.0'}}, (response) => {
            if (response.statusCode === 301 || response.statusCode === 302) {
                return download(response.headers.location, name).then(resolve).catch(reject);
            }
            
            if (response.statusCode !== 200) {
                return reject(new Error(`HTTP ${response.statusCode}`));
            }
            
            const file = fs.createWriteStream(dest);
            response.pipe(file);
            
            file.on('finish', () => {
                file.close();
                const size = fs.statSync(dest).size;
                console.log(`✓ ${name}: ${(size/1024).toFixed(0)} KB`);
                resolve();
            });
            
            file.on('error', reject);
        }).on('error', reject);
    });
}

(async () => {
    for (const img of urls) {
        try {
            console.log(`Trying: ${img.name}...`);
            await download(img.url, img.name);
            console.log('✓ SUCCESS!');
            process.exit(0);
        } catch (err) {
            console.error(`✗ ${img.name}: ${err.message}`);
        }
    }
    console.error('All URLs failed.');
    process.exit(1);
})();
