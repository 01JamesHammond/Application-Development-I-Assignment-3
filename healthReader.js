const fs = require('fs/promises');

async function healthMetricsCounter(path) {
    const data = await fs.readFile(path, 'utf8');
    let healthData = JSON.parse(data)
    let totalHealthEntries = healthData.metrics.length
    //console.log('Total health entries:', healthData.metrics.length);
    return totalHealthEntries
}

//healthMetricsCounter("./data/health-metrics.json");


module.exports = {
    healthMetricsCounter
}