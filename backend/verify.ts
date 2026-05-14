import { Client } from 'pg';
import * as dotenv from 'dotenv';
dotenv.config();

const client = new Client({ connectionString: process.env.DATABASE_URL });
async function main() {
    await client.connect();
    await client.query("UPDATE \"User\" SET \"isEmailVerified\" = true, \"emailVerificationToken\" = null WHERE \"email\" = 'newtestuser@example.com'");
    await client.query("UPDATE \"User\" SET \"role\" = 'ADMIN' WHERE \"email\" = 'newtestuser@example.com'");
    console.log("Verified and made ADMIN");
    await client.end();
}
main();
