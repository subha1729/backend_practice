import {z} from 'zod';

const Email = z.string().email();
console.log(Email.safeParse("aasha@example.com").success);
console.log(Email.safeParse("nope").success)