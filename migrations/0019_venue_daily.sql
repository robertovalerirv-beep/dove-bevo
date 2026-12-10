-- SPEC 1.21 (ADR 0054): interest in each public bar, for the admin only. Anonymous daily sums per bar:
-- bar page openings, of which from the name search and from a link, and taps on «Indicazioni». No
-- identifier, no position: who opened a page is never stored (each address counts once per bar and day
-- through a day-salted HMAC in dedup, deleted within 48 h). The cell is the bar's own cell, kept so the
-- admin can read the bar's name from the static file. Rows older than 400 days are deleted by the cron.
CREATE TABLE venue_daily (
  day TEXT NOT NULL,
  venue_key TEXT NOT NULL,
  cell TEXT NOT NULL,
  views INTEGER NOT NULL DEFAULT 0,
  directions INTEGER NOT NULL DEFAULT 0,
  from_search INTEGER NOT NULL DEFAULT 0,
  from_link INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, venue_key)
) WITHOUT ROWID;
-- The openings of the verified bars counted until now (metrics_daily, prop "venue:<key>") move here, so
-- their history continues; a bar no longer verified has no known cell and is left out.
INSERT INTO venue_daily (day, venue_key, cell, views)
  SELECT m.day, v.venue_key, v.cell, m.n FROM metrics_daily m
  JOIN venues_verified v ON m.prop = 'venue:' || v.venue_key
  WHERE m.event = 'venue_viewed';
