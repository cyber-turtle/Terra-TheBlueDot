import fs from 'fs';
import https from 'https';

// Try Wikimedia Commons direct file URL
const url = 'https://upload.wikimedia.org/wikipedia/commons/4/47/ISS_solar_arrays.jpg';
const dest = 'public/images/renewable-energy.jpg';

const download = (url, dest) => {
    return new Promise((resolve, reject) => {
        const options = {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
        };

        https.get(url, options, (response) => {
            console.log(`Status: ${response.statusCode}`);
            
            if (response.statusCode === 301 || response.statusCode === 302) {
                console.log(`Redirect to: ${response.headers.location}`);
                download(response.headers.location, dest).then(resolve).catch(reject);
                return;
            }
            
            if (response.statusCode !== 200) {
                reject(new Error(`Status ${response.statusCode}`));
                return;
            }

            const file = fs.createWriteStream(dest);
            response.pipe(file);
            
            file.on('finish', () => {
                file.close();
                const stats = fs.statSync(dest);
                console.log(`Downloaded successfully! Size: ${stats.size} bytes`);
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

download(url, dest)
    .then(() => console.log('Done!'))
    .catch(err => console.error('Error:', err.message));
