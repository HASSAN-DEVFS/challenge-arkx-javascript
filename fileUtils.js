const { error } = require("console");
const { errorMonitor } = require("events");

const fs = require("fs").promises;

async function readFileAsync (Pathname){
    try {
        const data = await fs.readFile(Pathname , "utf-8");
        return data;
    }catch(error){
        throw new Error(`Problème lier à l'écriture ${error.message}`);
    }
}


async function writeFileasyn(Pathname , content) {
    try{
         await fs.writeFile(Pathname,content);
         return "Fichiere ecrit avec success";
    }catch(error){
        throw new Error(`Fichier non ecrit ${error.message}`)
    }
}