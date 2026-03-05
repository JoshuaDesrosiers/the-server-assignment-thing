const express = require('express');
const path = require('path');

const app = express();
const log = {}
const logger = (req, res, next) => {
    const timeOfRequest = new Date().toLocaleString();
    console.log(`${req.method}: ${req.originalUrl} - ${timeOfRequest}`);
    log[timeOfRequest] = { req: JSON.stringify(req.headers), method:req.method}
    next();
}
app.use(logger)
const viewLog = (req, res, next) => {
    res.send(log);
}
const serveData = (req, res, next) => {
    res.send({ 'data': 'none of your business' });
}
// the file path to the dist directory
const pathToFrontend = path.join(__dirname, '../frontend/dist');

// generate middleware using the file path
const serveStatic = express.static(pathToFrontend);

// Register the serveStatic middleware before the remaining controllers
app.use(serveStatic);
app.get('/api/data', serveData)
app.get('/api/log', viewLog)
// other controllers 

const PORT = 8080;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});