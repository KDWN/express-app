import mongoose from "mongoose";
import neo4j from 'neo4j-driver';


export const connectDB = async () => {
    const MONGODB_URI = 'mongodb+srv://Arktic:Arktic123@cluster0.awwxbpj.mongodb.net/expressTest'

    try {
        await mongoose.connect(MONGODB_URI).then( () => {
            console.log('Database connected')
        })
    } catch (err) {
        console.error(`There was an issue connecting to the database ${err}`)
    }
}

export const driver = neo4j.driver(
    "neo4j+s://e4793ad6.databases.neo4j.io",
    neo4j.auth.basic(
        "e4793ad6",
        "He5UyxNBVJSqo6-DCiVG8RAMkmae8uYO3nPDYHltWQo"
    )
)

export const startDriver = async () => {
    try {
        const serverInfo = await driver.getServerInfo();
        console.log('Database connected');
        console.log(serverInfo)
        return driver
    } catch (err) {
        console.error(`There was an issue connecting to the database: ${err}`);
        await driver.close()
        process.exit(1)
    }
}

export const cleanup = async (driver) => {
    console.log('Closing Driver')
    await driver.close()
    console.log('Driver closed')
    process.exit(0);
}