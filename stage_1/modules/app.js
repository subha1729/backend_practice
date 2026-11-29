
import multiply, {add} from "./math.js";
import {readFile} from "node:fs/promises"

const text = await readFile("D:\\Marquee Training\\Node.js\\modules\\note.txt", "utf8");

console.log(text);

console.log(process.env.PORT);

import readline  from "node:readline/promises";
import {stdin as input, stdout as output} from "node:process";

const rl = readline.createInterface({input, output});

const name = await rl.question("What's your name? ");
console.log(`Hi, ${name}`);

rl.close();