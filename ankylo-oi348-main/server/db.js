// Opens the PGlite database (stored in server/data) and creates the tables from schema.sql.
// Every route file imports this one shared connection.

import fs from 'node:fs'
import { PGlite, types } from '@electric-sql/pglite'

// Parsers return values in the same shape the frontend already uses:
// NUMERIC as numbers (not text) and DATE as "YYYY-MM-DD" (not Date objects)
const db = new PGlite('./data', {
    parsers: {
        [types.NUMERIC]: value => Number(value),
        [types.DATE]: value => value,
    },
})

// Safe to run on every start: CREATE TABLE IF NOT EXISTS skips tables that already exist
const schema = fs.readFileSync(new URL('./schema.sql', import.meta.url), 'utf8')
await db.exec(schema)

export default db