
import fs from 'fs';
import https from 'https';
import path from 'path';
import { URL } from 'url';

const images = [
    {
        url: 'https://upload.wikimedia.org/wikipedia/commons/b/ae/Sarychev_Peak_eruption_on_12_June_2009%2C_taken_by_the_ISS.jpg',
        dest: 'public/images/volcano.jpg'
    },
    {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/The_earth_at_night.jpg/1280px-The_earth_at_night.jpg',
        dest: 'public/images/climate-change.jpg'
    },
    {
        url: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Space_Station_Solar_Arrays.jpg',
        dest: 'public/images/renewable-energy.jpg'
    }
];

const downloadImage = (inputUrl, dest) => {
    return new Promise((resolve, reject) => {
        const tryDownload = (currentUrl) => {
            const options = {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
                }
            };

            https.get(currentUrl, options, (response) => {
                // Handle Redirects
                if (response.statusCode === 301 || response.statusCode === 302) {
                    if (response.headers.location) {
                        console.log(`Redirecting to ${response.headers.location}`);
                        tryDownload(response.headers.location);
                        return;
                    }
                }

                if (response.statusCode !== 200) {
                    reject(new Error(`Failed to download ${currentUrl}, status code: ${response.statusCode}`));
                    return;
                }

                const file = fs.createWriteStream(dest);
                response.pipe(file);
                file.on('finish', () => {
                    file.close();
                    console.log(`Downloaded ${dest}`);
                    resolve();
                });
            }).on('error', (err) => {
                fs.unlink(dest, () => {});
                reject(err);
            });
        };

        tryDownload(inputUrl);
    });
};

async function downloadAll() {
    for (const img of images) {
        try {
            await downloadImage(img.url, img.dest);
        } catch (error) {
            console.error(`Error downloading ${img.url}:`, error.message);
        }
    }
}

downloadAll();
