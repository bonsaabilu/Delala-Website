require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

async function run() {
    console.log("Checking buckets...");
    const { data, error } = await supabase.storage.listBuckets();
    if (error) {
        console.error("Error fetching buckets:", error);
    } else {
        console.log("Buckets:", data.map(b => b.name));
        if (!data.find(b => b.name === 'documents')) {
            console.log("Creating 'documents' bucket...");
            const { error: createError } = await supabase.storage.createBucket('documents', { public: true });
            if (createError) console.error("Create error:", createError);
            else console.log("Created 'documents' bucket.");
        }
    }
}
run();
