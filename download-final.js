import fs from 'fs';
import https from 'https';

// Use NASA's Visible Earth - high quality, reliable
const url = 'https://eoimages.gsfc.nasa.gov/images/imagerecords/78000/78314/ISS036-E-2_lrg.jpg';
const dest = 'public/images/renewable-energy.jpg';

const download = (url, dest) => {
    return new Promise((resolve, reject) => {
        const options = {
            headers: {
                'User-Agent': 'Mozilla/5.0'
            }
        };

        https.get(url, options, (response) => {
            if (response.statusCode === 301 || response.statusCode === 302) {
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
                console.log('Downloaded successfully');
                resolve();
            });
        }).on('error', (err) => {
            reject(err);
        });
    });
};

download(url, dest).catch(console.error);
