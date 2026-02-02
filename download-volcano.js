
import fs from 'fs';
import https from 'https';

const url = 'https://eol.jsc.nasa.gov/DatabaseImages/ESC/large/ISS020/ISS020-E-9048.JPG';
const dest = 'public/images/volcano.jpg';

const download = (url, dest) => {
    const file = fs.createWriteStream(dest);
    const options = {
        headers: {
            'User-Agent': 'Mozilla/5.0'
        }
    };

    https.get(url, options, (response) => {
        if (response.statusCode === 301 || response.statusCode === 302) {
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
