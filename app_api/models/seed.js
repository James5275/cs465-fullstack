//Bring in the DB connection and the Trip Schema
const Mongoose = require('./db');
const Trip = require('./travlr');

//Read Seed Data From json file
var fs = require('fs');
var trips = JSON.parse(fs.readFileSync('./data/trips.json','utf8'));

//delete any existing records, then insert seed data 
const seedDB = async () => {
    await Trip.deleteMany({})
    await Trip.insertMany(trips);
};

//Close the MongoDB connection and exit
seedDB().then(async () => {
    await Mongoose.connection.close();
    process.exit(0);
});