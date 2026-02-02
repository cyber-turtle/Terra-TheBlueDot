
import fs from 'fs';
import https from 'https';

const url = 'https://upload.wikimedia.org/wikipedia/commons/e/e0/ISS._Sunrise_Through_the_Solar_Arrays.jpg';
const dest = 'public/images/renewable-energy.jpg';

const download = (url, dest) => {
    const file = fs.createWriteStream(dest);
    const options = {
        headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
    };

    https.get(url, options, (response) => {
        if (response.statusCode === 301 || response.statusCode === 302) {
             console.log(`Redirecting...`);
             download(response.headers.location, dest);
             return;
        }
        response.pipe(file);
        file.on('finish', () => {
            file.close();
            console.log('Download complete');
        });
    }).on('error', (err) => {
        console.error('Error:', err.message);
    });
};

download(url, dest);
