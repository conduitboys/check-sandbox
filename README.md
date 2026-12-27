# check-sandbox
Test repository for Open Conduit's production checks. Nothing here is real.

## Tests

The tests need a Postgres server. Point `DATABASE_URL` at a database you don't mind having its `entries` table emptied, then run:

```sh
npm install
DATABASE_URL=postgresql://user@host/dbname npm test
```

The schema lives in `db/schema.sql`; the tests apply it before they run.
