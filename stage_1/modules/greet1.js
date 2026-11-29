import { parseArgs } from "node:util";

// configure the flags
const { values, positionals } = parseArgs({
  options: {
  // name
    name: { type: "string", short: "n", default: "World" },  // shout
    shout: { type: "boolean", short: "s" },
  },
  allowPositionals: true,
});

const msg = `Hello, ${values.name}`;
console.log(values.shout ? msg.toUpperCase() : msg); // check if shout was used