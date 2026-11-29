import {readFile, writeFile} from "node:fs/promises";
import path from "node:path";

const FILE = path.join(import.meta.dirname, "notes.json");

async function  load() {
    try{
        return JSON.parse(await readFile(FILE, "utf8"));
    } catch (err){
          if(err.code === "ENOENT") return [];
          throw err;
    }
}

const save = (notes) => writeFile(FILE, JSON.stringify(notes, null, 2));

const [command, ...args] = process.argv.slice(2);
const notes = await load();

switch(command) {
    case "add": {
        const text = args.join(" ");
        if(!text) {console.error("Usage: add <text>");
            process.exit(1);
        }

        notes.push({id: Date.now(), text, done: false});
        await save(notes);
        console.log("Added.");
        break;
    }

    case "list":
        notes.forEach((n, i) => {
            console.log(`${i+1}. [${n.done ? "x" : " "}] ${n.text}`);  
        });

        break;
    default : console.log("Commands: add <text> | list | done <n> | remove <n>");
}