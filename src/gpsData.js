// GameOn Collective — GPS Lab data
// Tracking started Sunday 27 September 2026.
// Only verified performance values are entered.
// Unverified measurements remain null.

export const TRACKING_START = '2026-09-27';
export const TOTAL_VESTS = 3;

export const VEST_ASSIGNMENTS = {
  'marline-atieno': 1,
  'veronicah-nyambura': 2,
  'iddah-adhiambo': 3,
};

export const GPS_SESSIONS = [
  {
    title: 'Session 01 — Mathare United Women vs Kibera Soccer Women',
    date: '2026-09-27',
    detail: 'Mathare United Women FC vs Kibera Soccer Women · 3 athletes · 3 vests',
    status: 'completed',
  },
  {
    title: 'Session 02 — Mathare United Women vs Kayole Starlets',
    date: '2026-10-04',
    detail: 'Mathare United Women FC 1–1 Kayole Starlets FC · 3 athletes · 3 vests',
    status: 'completed',
  },
  {
    title: 'Session 03 — Police Bullets vs Mathare United Women',
    date: '2026-10-24',
    detail: 'Police Bullets 4–0 Mathare United Women FC · 2 athletes tracked',
    status: 'completed',
  },
  {
    title: 'Session 04 — Zetech Sparks vs Mathare United Women',
    date: '2026-11-07',
    detail: 'Zetech Sparks vs Mathare United Women FC · 2 athletes tracked',
    status: 'completed',
  },
  {
    title: 'Session 05 — Mathare United Women vs Shabana Starlets',
    date: '2026-11-15',
    detail: 'Mathare United Women FC 0–0 Shabana Starlets FC · 2 athletes tracked',
    status: 'completed',
  },
  {
    title: 'Session 06 — Trinity Starlets vs Mathare United Women',
    date: '2026-11-21',
    detail: 'Trinity Starlets 0–1 Mathare United Women FC · 2 athletes tracked',
    status: 'completed',
  },
];

export const GPS_METRICS = [
  { key: 'distance_km', label: 'Total distance', unit: 'km' },
  { key: 'm_per_min', label: 'Distance per minute', unit: 'm/min' },
  { key: 'max_speed_kmh', label: 'Max speed', unit: 'km/h' },
  { key: 'peak_accel_ms2', label: 'Peak acceleration', unit: 'm/s²' },
  { key: 'sprints', label: 'Sprints', unit: '' },
  { key: 'accelerations', label: 'Accelerations', unit: '' },
  { key: 'decelerations', label: 'Decelerations', unit: '' },
  { key: 'workload', label: 'Player Load', unit: 'AU' },
  { key: 'duration_min', label: 'Minutes played', unit: 'min' },
];

const empty = () => ({
  distance_km: null,
  m_per_min: null,
  max_speed_kmh: null,
  peak_accel_ms2: null,
  sprints: null,
  accelerations: null,
  decelerations: null,
  workload: null,
  duration_min: null,
});

// Individual match records.
// Acceleration and deceleration counts reflect Titan's
// configured acceleration/deceleration zones.

export const GPS_SESSION_STATS = {
  '2026-09-27': {
    'marline-atieno': {
      ...empty(),
      distance_km: 11.38,
      max_speed_kmh: 28.49,
      peak_accel_ms2: 5.0,
      sprints: 43,
      accelerations: 254,
      decelerations: 217,
      workload: 186.63,
      duration_min: 90,
    },
    'veronicah-nyambura': {
      ...empty(),
      distance_km: 13.48,
      max_speed_kmh: 27.51,
      peak_accel_ms2: 5.1,
      sprints: 63,
      accelerations: 291,
      decelerations: 265,
      workload: 286.49,
      duration_min: 90,
    },
    'iddah-adhiambo': {
      ...empty(),
      distance_km: 10.38,
      max_speed_kmh: 29.60,
      peak_accel_ms2: 5.7,
      sprints: 40,
      accelerations: 220,
      decelerations: 188,
      workload: 207.31,
      duration_min: 70,
    },
  },

  '2026-10-04': {
    'marline-atieno': {
      ...empty(),
      distance_km: 7.82,
      max_speed_kmh: 26.27,
      peak_accel_ms2: 5.2,
      workload: 127.36,
      duration_min: 90,
    },
    'veronicah-nyambura': {
      ...empty(),
      distance_km: 10.37,
      max_speed_kmh: 27.81,
      peak_accel_ms2: 4.9,
      workload: 239.45,
      duration_min: 90,
    },
    'iddah-adhiambo': {
      ...empty(),
      distance_km: 5.18,
      max_speed_kmh: 27.94,
      peak_accel_ms2: 4.8,
      workload: 107.96,
    },
  },

  // Marline Atieno was not tracked in this match.
  '2026-10-24': {
    'veronicah-nyambura': {
      ...empty(),
      distance_km: 10.39,
      max_speed_kmh: 28.57,
      peak_accel_ms2: 5.9,
      sprints: 66,
      accelerations: 179,
      decelerations: 143,
      workload: 286.0,
      duration_min: 90,
    },
    'iddah-adhiambo': {
      ...empty(),
      distance_km: 7.9,
      max_speed_kmh: 28.75,
      peak_accel_ms2: 4.9,
      sprints: 35,
      accelerations: 98,
      decelerations: 93,
      workload: 172.73,
      duration_min: 90,
    },
  },

  // Marline Atieno was not tracked in this match.
  '2026-11-07': {
    'veronicah-nyambura': {
      ...empty(),
      distance_km: 8.63,
      max_speed_kmh: 29.51,
      peak_accel_ms2: 4.8,
      sprints: 46,
      accelerations: 143,
      decelerations: 156,
      workload: 215.03,
      duration_min: 90,
    },
    'iddah-adhiambo': {
      ...empty(),
      distance_km: 4.64,
      max_speed_kmh: 28.9,
      peak_accel_ms2: 5.4,
      sprints: 30,
      accelerations: 40,
      decelerations: 50,
      workload: 120.65,
      duration_min: 60,
    },
  },

  // Iddah Adhiambo was not tracked in this match.
  '2026-11-15': {
    'marline-atieno': {
      ...empty(),
      distance_km: 7.73,
      max_speed_kmh: 26.86,
      peak_accel_ms2: 4.7,
      sprints: 24,
      accelerations: 161,
      decelerations: 141,
      workload: 107.05,
      duration_min: 90,
    },
    'veronicah-nyambura': {
      ...empty(),
      distance_km: 9.55,
      max_speed_kmh: 28.76,
      peak_accel_ms2: 5.0,
      sprints: 50,
      accelerations: 225,
      decelerations: 188,
      workload: 262.29,
      duration_min: 90,
    },
  },

  // Iddah Adhiambo was not tracked in this match.
  '2026-11-21': {
    'marline-atieno': {
      ...empty(),
      distance_km: 7.61,
      max_speed_kmh: 25.98,
      peak_accel_ms2: 5.2,
      sprints: 15,
      accelerations: 146,
      decelerations: 137,
      workload: 86.57,
      duration_min: 90,
    },
    'veronicah-nyambura': {
      ...empty(),
      distance_km: 9.48,
      max_speed_kmh: 29.58,
      peak_accel_ms2: 5.5,
      sprints: 54,
      accelerations: 169,
      decelerations: 167,
      workload: 244.68,
      duration_min: 90,
    },
  },
};

// Distance per minute is calculated automatically
// from distance and minutes played. Do not type it in.
Object.values(GPS_SESSION_STATS).forEach((match) => {
  Object.values(match).forEach((record) => {
    const { distance_km: km, duration_min: mins } = record;
    record.m_per_min =
      typeof km === 'number' && typeof mins === 'number' && mins > 0
        ? Math.round((km * 1000) / mins)
        : null;
  });
});

// Build the latest-session and season summaries
// from the individual match records.

const sessionDates = Object.keys(GPS_SESSION_STATS).sort();

// Each athlete's latest session is the most recent match she was
// tracked in, so a missed match doesn't blank out her card.
const latestDateFor = (slug) =>
  [...sessionDates].reverse().find((date) => GPS_SESSION_STATS[date][slug]);

const athleteSlugs = Object.keys(VEST_ASSIGNMENTS);

const sumVerified = (records, key) => {
  const values = records
    .map((record) => record[key])
    .filter((value) => typeof value === 'number');

  // Do not present a partial total as a complete total.
  if (values.length !== records.length) return null;

  return values.reduce((total, value) => total + value, 0);
};

const maxVerified = (records, key) => {
  const values = records
    .map((record) => record[key])
    .filter((value) => typeof value === 'number');

  if (values.length !== records.length) return null;

  return Math.max(...values);
};

export const GPS_STATS = Object.fromEntries(
  athleteSlugs.map((slug) => {
    const records = sessionDates
      .map((date) => GPS_SESSION_STATS[date][slug])
      .filter(Boolean);

    return [
      slug,
      {
        sessions: records.length,

        latest: {
          ...empty(),
          ...(GPS_SESSION_STATS[latestDateFor(slug)]?.[slug] || {}),
        },

        season: {
          ...empty(),

          distance_km: Number(
            sumVerified(records, 'distance_km')?.toFixed(2)
          ),

          max_speed_kmh: maxVerified(records, 'max_speed_kmh'),

          peak_accel_ms2: maxVerified(records, 'peak_accel_ms2'),

          sprints: sumVerified(records, 'sprints'),
          accelerations: sumVerified(records, 'accelerations'),
          decelerations: sumVerified(records, 'decelerations'),

          // Player Load is intentionally left blank in the
          // season summary until we decide how to present it.
          workload: null,

          duration_min: sumVerified(records, 'duration_min'),
        },
      },
    ];
  })
);

