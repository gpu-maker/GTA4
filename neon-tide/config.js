// PROTOTYPE - NOT FOR PRODUCTION
// Question: Is weaving a physics car through a living harbor city under a rising heat meter fun for ten minutes?
// Date: 2026-12-16
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- Driving (Jolt WheeledVehicleController) ----
  engine_torque: { value: 520, min: 200, max: 1200, step: 10 },      // N·m, player-class cars
  cop_torque: { value: 640, min: 200, max: 1400, step: 10 },         // N·m, patrol cruisers
  traffic_torque: { value: 320, min: 100, max: 800, step: 10 },      // N·m, civilian traffic
  max_steer: { value: 0.55, min: 0.2, max: 0.9, step: 0.01 },        // rad, front wheels
  suspension_hz: { value: 1.6, min: 0.8, max: 3, step: 0.1 },        // spring frequency
  suspension_damping: { value: 0.5, min: 0.1, max: 1, step: 0.05 },  // damping ratio
  car_mass: { value: 1300, min: 600, max: 3000, step: 50 },          // kg, sedan
  steer_speed: { value: 4, min: 1, max: 10, step: 0.5 },             // how fast the wheel turns, per s
  brake_torque: { value: 1600, min: 500, max: 5000, step: 100 },     // N·m per wheel
  handbrake_torque: { value: 4000, min: 1000, max: 8000, step: 100 },// N·m rear wheels

  // ---- On foot ----
  walk_speed: { value: 5.5, min: 2, max: 10, step: 0.5 },            // m/s
  enter_range: { value: 4, min: 2, max: 8, step: 0.5 },              // m, to take a car

  // ---- City and traffic ----
  traffic_count: { value: 12, min: 0, max: 24, step: 1 },            // civilian cars
  parked_count: { value: 8, min: 0, max: 16, step: 1 },              // parked cars to take
  traffic_speed: { value: 9, min: 4, max: 16, step: 0.5 },           // m/s cruise

  // ---- Heat and police ----
  heat_per_cop: { value: 25, min: 10, max: 50, step: 1 },            // heat points per cruiser
  max_cops: { value: 4, min: 1, max: 8, step: 1 },
  cop_speed: { value: 24, min: 10, max: 40, step: 1 },               // m/s top chase speed
  heat_drain: { value: 7, min: 1, max: 20, step: 0.5 },              // per s once you lose them
  lose_range: { value: 70, min: 30, max: 150, step: 5 },             // m: no cop this close = lost
  lose_time: { value: 4, min: 1, max: 10, step: 0.5 },               // s with no cop near before drain
  jack_heat: { value: 12, min: 0, max: 40, step: 1 },                // taking a car
  jack_seen_heat: { value: 30, min: 0, max: 60, step: 1 },           // taking a car with a cop near
  crash_heat: { value: 6, min: 0, max: 30, step: 1 },                // hitting traffic hard
  cop_crash_heat: { value: 14, min: 0, max: 40, step: 1 },           // hitting a cruiser hard
  bust_range: { value: 7, min: 3, max: 15, step: 0.5 },              // m from a cruiser
  bust_speed: { value: 2.5, min: 0.5, max: 6, step: 0.5 },           // m/s: slower than this = pinned
  bust_time: { value: 2.5, min: 0.5, max: 6, step: 0.25 },           // s pinned = busted
  bust_fine: { value: 0.3, min: 0, max: 1, step: 0.05 },             // share of cash lost

  // ---- Jobs ----
  rank_step: { value: 5000, min: 1000, max: 20000, step: 250 },      // $ per rank: the game never ends
  day_length: { value: 480, min: 60, max: 1800, step: 30 },          // s for a full sunset-night-dawn cycle
  job_time_floor: { value: 0.55, min: 0.3, max: 1, step: 0.05 },     // timers never shrink below this share
  ramp_cap_jobs: { value: 8, min: 1, max: 30, step: 1 },             // parcel heat stops rising after this many jobs
  job_base_pay: { value: 250, min: 50, max: 1000, step: 25 },        // $
  job_pay_per_m: { value: 2.2, min: 0.5, max: 6, step: 0.1 },        // $ per metre of route
  job_heat_bonus: { value: 6, min: 0, max: 20, step: 0.5 },          // $ per heat point on delivery
  parcel_heat: { value: 0.9, min: 0, max: 5, step: 0.1 },            // heat per s, job 1
  parcel_heat_ramp: { value: 0.55, min: 0, max: 3, step: 0.05 },     // extra heat per s, each job done
  job_time_per_m: { value: 0.16, min: 0.05, max: 0.4, step: 0.01 },  // s of timer per metre
  job_time_ramp: { value: 0.9, min: 0.6, max: 1, step: 0.01 },       // timer multiplier, each job done
  job_fail_heat: { value: 15, min: 0, max: 40, step: 1 },
};
