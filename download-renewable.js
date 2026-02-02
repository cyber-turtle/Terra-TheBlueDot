import fs from 'fs';
import https from 'https';

// Try multiple renewable energy image URLs
const urls = [
    'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/ISS._Sunrise_Through_the_Solar_Arrays.jpg/1280px-ISS._Sunrise_Through_the_Solar_Arrays.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/e/e0/Space_Station_Solar_Arrays.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/ISS_Solar_Panels.jpg/1280px-ISS_Solar_Panels.jpg'
];

const dest = 'public/images/renewable-energy.jpg';

const download = (url, dest) => {
    return new Promise((resolve, reject) => {
        const options = {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
        };

        https.get(url, options, (response) => {
            if (response.statusCode === 301 || response.statusCode === 302) {
                download(response.headers.location, dest).then(resolve).catch(reject);
                return;
            }
            
            if (response.statusCode !== 200) {
                reject(new Error(`Status ${response.statusCode} for ${url}`));
                return;
            }

            const file = fs.createWriteStream(dest);
            response.pipe(file);
            file.on('finish', () => {
                file.close();
                console.log(`Downloaded successfully: ${dest}`);
                resolve();
            });
        }).on('error', (err) => {
            reject(err);
        });
    });
};

async function tryDownloads() {
    for (const url of urls) {
        try {
            console.log(`Trying: ${url}`);
            await download(url, dest);
            console.log('Success!');
            return;
        } catch (error) {
            console.error(`Failed: ${error.message}`);
        }
    }
    console.error('All URLs failed');
}

tryDownloads();
