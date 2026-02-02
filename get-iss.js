import https from 'https';
import fs from 'fs';

//  Try multiple ISS solar array URLs from NASA
const urls = [
    'https://images-assets.nasa.gov/image/iss043e089913/iss043e089913~orig.jpg',
    'https://images-assets.nasa.gov/image/iss042e298499/iss042e298499~orig.jpg',
    'https://images-assets.nasa.gov/image/iss046e006712/iss046e006712~orig.jpg'
];

const dest = 'public/images/renewable-energy.jpg';

function download(url) {
    return new Promise((resolve, reject) => {
        https.get(url, {headers: {'User-Agent': 'Mozilla/5.0'}}, (response) => {
            if (response.statusCode === 301 || response.statusCode === 302) {
                return download(response.headers.location).then(resolve).catch(reject);
            }
            
            if (response.statusCode !== 200) {
                return reject(new Error(`HTTP ${response.statusCode}`));
            }
            
            const file = fs.createWriteStream(dest);
            response.pipe(file);
            
            file.on('finish', () => {
                file.close();
                const size = fs.statSync(dest).size;
                console.log(`✓ Downloaded: ${(size/1024).toFixed(0)} KB from ${url}`);
                resolve();
            });
            
            file.on('error', reject);
        }).on('error', reject);
    });
}

(async () => {
    for (const url of urls) {
        try {
            console.log(`Trying: ${url}`);
            await download(url);
            console.log('SUCCESS!');
            process.exit(0);
        } catch (err) {
            console.error(`Failed: ${err.message}`);
        }
    }
    console.error('All URLs failed.');
})();
