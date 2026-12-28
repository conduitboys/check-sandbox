CREATE TABLE IF NOT EXISTS entries (
  id          bigserial PRIMARY KEY,
  name        text NOT NULL,
  message     text NOT NULL,
  written_at  timestamptz NOT NULL DEFAULT now()
);
