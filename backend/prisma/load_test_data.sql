INSERT INTO reservations (user_id, resource_id, starts_at, ends_at, status)
SELECT
  u.id,
  r.id,
  timestamptz '2027-08-01 00:00+00' + (n * interval '1 hour'),
  timestamptz '2027-08-01 00:00+00' + (n * interval '1 hour') + interval '1 hour',
  CASE WHEN n % 10 = 0 THEN 'CANCELLED'::"ReservationStatus" ELSE 'CONFIRMED'::"ReservationStatus" END
FROM (
  SELECT id, row_number() OVER (ORDER BY id) AS rn
  FROM resources WHERE name LIKE 'LOAD-%'
) r
CROSS JOIN generate_series(0, 999) AS n
JOIN (
  SELECT id, row_number() OVER (ORDER BY id) AS rn
  FROM users WHERE email LIKE 'load%@test.local'
) u ON u.rn = ((r.rn + n) % 100) + 1;