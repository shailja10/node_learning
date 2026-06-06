// Go to MongoDB website
// Create a free M0 cluster
// Create a user
// Get the connection string
const { MongoClient } = require('mongodb');

const url = "mongodb+srv://node_learning:Shailja10@node.ho27gpb.mongodb.net/?appName=Node";
const client = new MongoClient(url);
const dbName = 'HelloWorld';

async function main() {
    //use connect method to connect to the server.
    await client.connect();
    console.log("Connected successfully to the server");
    const db = client.db(dbName);
    const collection = db.collection('users');

    // Inserting single  data into mongodb
    await collection.insertOne(
        {
            'firstname' : "Shailja",
            "lastname" : "Trivedi",
            "city" : "Vadodata",
            "phone_number" : "1234567890"
        },
    );
    // Inserting bulk data into mongodb
    await collection.insertMany([
        {
            'firstname' : "Aditya",
            "lastname" : "Trivedi",
            "city" : "Udaipur",
            "phone_number" : "1234567890"
        },
        {
            'firstname' : "Bhagvat Prassad",
            "lastname" : "Trivedi",
            "city" : "Fatehpur",
            "phone_number" : "9925007026"
        },        
        {
            'firstname' : "Sarita",
            "lastname" : "Trivedi",
            "city" : "Fatehpur",
            "phone_number" : "9979847026"
        }
    ]);

    //Read the data in mongodb 
    const findAllResults = await collection.find({}).toArray();

    //Select * from users where city = 'Fatehpur'
    const findSpecifcResults = await collection.find({city: "Fatehpur"}).toArray();

    console.log("Found the documents => ", findAllResults);
    return "done";
}

main()
    .then(console.log)
    .catch(console.error)
    .finally(() => client.close());