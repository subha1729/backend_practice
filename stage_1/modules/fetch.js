const res = await fetch("https://jsonplaceholder.typicode.com/users/1");

if(!res.ok) throw new Error(`HTTP ${res.status}`);
const user = await res.json();
console.log(user.name);

