import sqlite3 from 'sqlite3'
import { open } from 'sqlite'

export default async function getAllPasses(dbFileName) {
    let ret;

    try {
        const db = await open({
            filename: fileName,
            driver: sqlite3.Database
        });

        ret = await Object.values(db.all(`SELECT PassName FROM RailPasses`));
        
    } catch (err) {
        console.log(`ERROR: ${err}`)
        ret = err;
    } finally {
        await closeDatabase(db);
    }

    return ret;
}

async function openDatabase(fileName) {
    // open the database
    const db = await open({
        filename: fileName,
        driver: sqlite3.Database
    })

    return db;
}

async function closeDatabase(db) {
    await db.close();
}

async function createTable(db, tableName, columns) {
    await db.exec(`CREATE TABLE ${tableName} (\n${columns.join(`,\n`)}\nPRIMARY KEY (${columns[0].split(' ')[0]}));`);
}

function createNewDatabase(fileName) {
    new sqlite3.Database(fileName);
}

async function initDb(dbFileName){
    await createNewDatabase(dbFileName);
    const db = await openDatabase(dbFileName);
    await createTable(db, 'RailPasses', passColumns);
}

async function populateDb(dbFileName, jsonFileName){
    const db = await openDatabase(dbFileName);
    const jsonFileContents = await readFileSync(jsonFileName);
    const data = jsonFileContents.length > 0 ? new Map(Object.entries(JSON.parse(jsonFileContents))) : new Map();
    let locations = [];

    for(const pass of data.entries()){
        await db.run(
            `INSERT INTO RailPasses VALUES (${classesToAdd.join(', ')});`
        );

        pass.locations.forEach((location) => {
            if (!locations.includes(location))
                locations.push(location);
            })
    }

    locations.forEach(async (location) => await createTable(db, location.name, locationColumns));
}

const passColumns = {
    PassName: 'VARCHAR(255)',
    DaysValidFor: 'INT',
    CostInJPY: 'INT',
    Locations: 'VARCHAR(255)'
};

const locationColumns = {
    PassName: 'VARCHAR(255)'
};