import { Client } from 'pg';
import * as dotenv from 'dotenv';
dotenv.config();

const client = new Client({ connectionString: process.env.DATABASE_URL });
async function main() {
    await client.connect();
    const res = await client.query("SELECT * FROM \"User\" WHERE \"email\" = 'testuser@example.com'");
    console.log(res.rows[0]);
    await client.end();
}
main();
