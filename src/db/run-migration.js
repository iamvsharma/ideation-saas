const { neon } = require('@neondatabase/serverless');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: '.env.local' });

async function runMigration() {
  if (!process.env.DATABASE_URL) {
    console.error('DATABASE_URL is not defined in .env.local');
    process.exit(1);
  }

  const sql = neon(process.env.DATABASE_URL);
  
  const migrationsDir = path.join(__dirname, 'migrations');
  if (!fs.existsSync(migrationsDir)) {
    console.error('Migrations directory not found:', migrationsDir);
    process.exit(1);
  }

  const files = fs.readdirSync(migrationsDir)
    .filter(f => f.endsWith('.sql'))
    .sort();

  console.log(`Found ${files.length} migration files in folder.`);

  for (const file of files) {
    const migrationPath = path.join(migrationsDir, file);
    const migrationSql = fs.readFileSync(migrationPath, 'utf8');

    console.log(`\n--- Running migration: ${file} ---`);
    const statements = migrationSql.split('--> statement-breakpoint');

    for (const statement of statements) {
      const trimmed = statement.trim();
      if (!trimmed) continue;

      console.log('Executing:', trimmed.substring(0, 75) + '...');
      try {
        await sql.query(trimmed);
        console.log('Success.');
      } catch (err) {
        if (
          err.message.includes('already exists') || 
          err.message.includes('already defined') ||
          err.message.includes('already been registered')
        ) {
          console.warn('Skipping (already exists/registered):', err.message);
        } else {
          console.error('Failed to execute statement:', err.message || err);
          process.exit(1); // Exit on actual error so we don't proceed with corrupted state
        }
      }
    }
  }

  console.log('\nAll migrations completed.');
}

runMigration().catch(console.error);
