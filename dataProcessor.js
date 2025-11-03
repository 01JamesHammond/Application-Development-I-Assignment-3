require('dotenv').config();
const { workoutCalculator } = require('./workoutReader.js');
const { healthMetricsCounter } = require('./healthReader.js');



console.log(process.env.USER_NAME); // "James"
console.log(process.env.WEEKLY_GOAL); // "225"

async function processFiles(){
    console.log("Processing data for: " + process.env.USER_NAME)
    console.log("Reading workout data...")
    const workoutData = await workoutCalculator("./data/workouts.csv");
    console.log("total workouts: " + workoutData.totalWorkouts)
    console.log("Total minutes: " + workoutData.totalMinutes)
    console.log("Reading health data...")
    const totalHealthEntries = await healthMetricsCounter("./data/health-metrics.json");
    console.log('Total health entries: ' +  totalHealthEntries);

    console.log("")
    console.log(" === SUMMARY ===")
    console.log("Workouts found: " + workoutData.totalWorkouts)
    console.log("Total workout minutes: " + workoutData.totalMinutes)
    console.log("Health entries found: " + totalHealthEntries)
    console.log("Weekly goal: " + process.env.WEEKLY_GOAL)
    console.log("Congratulation " + process.env.USER_NAME + "! You have exceeded your weekly goal!")

    
}







processFiles();
// Processing data for: Alex 
// 📁 Reading workout data...
// Total workouts: 10
// Total minutes: 330
// 📁 Reading health data...
// Total health entries: 8

// === SUMMARY ===
// Workouts found: 10
// Total workout minutes: 330
// Health entries found: 8
// Weekly goal: 150 minutes
// 🎉 Congratulations Alex! You have exceeded your weekly goal!

