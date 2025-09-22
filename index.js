const http = require('http');
const fs = require('fs');
const url = require('url');
const path = require('path');

http.createServer((req, res) => {
    // Parse the request URL to get the pathname (e.g., '/', '/about')
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

    // Determine which HTML file to serve based on the pathname
    let filePath = '';
    switch (pathname) {
        case '/':
            filePath = path.join(__dirname, 'index.html');
            break;
        case '/about':
            filePath = path.join(__dirname, 'about.html');
            break;
        case '/contact-me':
            filePath = path.join(__dirname, 'contact-me.html');
            break;
        default:
            // For any other path, serve the 404 page
            filePath = path.join(__dirname, '404.html');
            break;
    }

    // Read the determined file from the file system
    fs.readFile(filePath, (err, data) => {
        if (err) {
            // If there's an error (like the file doesn't exist), send a 500 server error
            res.writeHead(500, { 'Content-Type': 'text/html' });
            res.write('<h1>500 - Internal Server Error</h1>');
            return res.end();
        }

        // Determine the correct status code (200 for OK, 404 for Not Found)
        const statusCode = (pathname === '/' || pathname === '/about' || pathname === '/contact-me') ? 200 : 404;
        
        // Write the HTTP header
        res.writeHead(statusCode, { 'Content-Type': 'text/html' });

        // Write the file content to the response
        res.write(data);

        // End the response
        return res.end();
    });

}).listen(8080, () => {
    console.log('Server is running on http://localhost:8080');
});