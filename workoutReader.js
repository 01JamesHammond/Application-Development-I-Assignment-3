
const fs = require('fs');
const csv = require('csv-parser');

async function readSalesData(filepath) {
    return new Promise((resolve, reject) => {
        const results = [];
        
        fs.createReadStream(filepath)
            .pipe(csv())
            .on('data', (row) => {
                results.push(row);
            })
            .on('end', () => {
                resolve(results);
            })
            .on('error', (error) => {
                reject(error);
            });
    });
}


async function workoutCalculator(filepath) {
    const workoutData = await readSalesData(filepath);
    //console.log('Total Workouts:', workoutData.length);
    let totalWorkouts = workoutData.length
    let totalMinutes = 0
    for (let i = 0; i < workoutData.length; i++){
        const entry = workoutData[i]
        totalMinutes += parseFloat(entry.duration)
    }
    //console.log('Total minutes:', totalMinutes);

    return { totalWorkouts, totalMinutes }

}







//workoutCalculator("./data/workouts.csv")




// Export functions so other files can use them
module.exports = {
    workoutCalculator
};
