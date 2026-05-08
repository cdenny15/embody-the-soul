export const RANGES = {
  steps:            { min: 2000,  max: 20000 },
  activeCalories:   { min: 100,   max: 1200  },
  restingHeartRate: { min: 40,    max: 100   },
  hrvMs:            { min: 20,    max: 80    },
  sleepHours:       { min: 3,     max: 10    },
  workoutDuration:  { min: 0,     max: 120   }
}

export function normalize(value, min, max) {
  // hint: one line, uses the formula (value - min) / (max - min)
  return Math.min(1, Math.max(0, (value - min) / (max - min)))
}

export default function normalizeDay(day) {
    console.log('in normalizer!')
    const out = {}
    for (const [key, range] of Object.entries(RANGES)) {
        if (day[key] == null){
            continue
        } else {
            out[key] = normalize(day[key], range.min, range.max)
        }
    }
    return out
}
