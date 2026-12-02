-- CASEFILE 14 – Der neueste Eintrag zuerst
-- Tabelle und Beispieldaten (einfach ausführen, z. B. mit DB Browser for SQLite
-- oder im Browser auf sqliteonline.com)
CREATE TABLE AccessLog (
    id        INTEGER PRIMARY KEY,
    user      TEXT,
    action    TEXT,
    timestamp TEXT
);

INSERT INTO AccessLog (user, action, timestamp) VALUES
    ('root',  'login',  '2026-12-01 08:00'),
    ('guest', 'login',  '2026-12-01 09:00'),
    ('root',  'delete', '2026-12-02 23:41'),
    ('root',  'login',  '2026-12-01 22:10');

-- Ersetze ___ . Ziel: neuester Eintrag zuerst (2026-12-02 ganz oben).
SELECT * FROM AccessLog
WHERE user = 'root'
ORDER BY timestamp ___;
