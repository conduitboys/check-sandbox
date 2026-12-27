async function latestEntries(db, { limit = 10, name = null } = {}) {
  const { rows } = await db.query(
    `SELECT id, name, message, written_at
       FROM entries
      WHERE $1::text IS NULL OR name = $1
      ORDER BY written_at DESC, id DESC
      LIMIT $2`,
    [name, limit],
  );
  return rows;
}

module.exports = { latestEntries };
