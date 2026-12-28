const { before, beforeEach, after, describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { Pool } = require('pg');
const { latestEntries } = require('../src/entries');

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error('DATABASE_URL must point at a Postgres server for the tests');
}

const schema = fs.readFileSync(path.join(__dirname, '..', 'db', 'schema.sql'), 'utf8');
const pool = new Pool({ connectionString: databaseUrl });

async function insert(name, message, writtenAt) {
  await pool.query(
    'INSERT INTO entries (name, message, written_at) VALUES ($1, $2, $3)',
    [name, message, writtenAt],
  );
}

const at = (minute) => new Date(Date.UTC(2026, 0, 1, 12, minute));

describe('latestEntries', () => {
  before(async () => {
    await pool.query(schema);
  });

  beforeEach(async () => {
    await pool.query('TRUNCATE entries RESTART IDENTITY');
  });

  after(async () => {
    await pool.end();
  });

  it('returns entries newest first, whatever order they were written in', async () => {
    await insert('ada', 'second', at(20));
    await insert('bob', 'oldest', at(10));
    await insert('cy', 'newest', at(30));

    const rows = await latestEntries(pool);

    assert.deepEqual(rows.map((r) => r.message), ['newest', 'second', 'oldest']);
  });

  it('returns at most limit entries, the newest ones', async () => {
    for (let minute = 1; minute <= 5; minute += 1) {
      await insert('ada', `message ${minute}`, at(minute));
    }

    const rows = await latestEntries(pool, { limit: 2 });

    assert.deepEqual(rows.map((r) => r.message), ['message 5', 'message 4']);
  });

  it('returns only the given name when a name is given, newest first', async () => {
    await insert('ada', 'ada early', at(1));
    await insert('bob', 'bob only', at(2));
    await insert('ada', 'ada late', at(3));

    const rows = await latestEntries(pool, { name: 'ada' });

    assert.deepEqual(rows.map((r) => r.message), ['ada late', 'ada early']);
    assert.ok(rows.every((r) => r.name === 'ada'));
  });

  it('applies the limit within a name filter', async () => {
    await insert('ada', 'one', at(1));
    await insert('ada', 'two', at(2));
    await insert('ada', 'three', at(3));
    await insert('bob', 'other', at(4));

    const rows = await latestEntries(pool, { name: 'ada', limit: 2 });

    assert.deepEqual(rows.map((r) => r.message), ['three', 'two']);
  });

  it('refuses an entry with no message', async () => {
    await assert.rejects(
      pool.query('INSERT INTO entries (name, message) VALUES ($1, $2)', ['ada', null]),
      (err) => err.code === '23502',
    );
  });
});
