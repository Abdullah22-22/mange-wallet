/* =========================
   DAYS OF WEEK CONFIG
   ========================= */
const DOW = [
  { key: "mon", label: "Mon", kind: "weekday" },
  { key: "tue", label: "Tue", kind: "weekday" },
  { key: "wed", label: "Wed", kind: "weekday" },
  { key: "thu", label: "Thu", kind: "weekday" },
  { key: "fri", label: "Fri", kind: "weekday" },
  { key: "sat", label: "Sat", kind: "weekend" },
  { key: "sun", label: "Sun", kind: "weekend" },
];

/* =========================
   DAY INDEX HELPER
   ========================= */
function dayIndexFromDayNumber(dayNumber) {
  return (dayNumber - 1) % 7;
}
/* =========================
   WEEK AGGREGATION LOGIC
   ========================= */
function Week(raw, mode = "avg") {
  /* =========================
       RAW SERIES DATA
       ========================= */
  const series = raw?.series || [];

  const current = series.find(
    (s) => s.id === "this_month")?.data || [];


  /* =========================
     INIT WEEK BUCKETS
     ========================= */
  const buckets = Array.from({ length: 7 },
    () => ({ sum: 0, count: 0 }))

  /* =========================
     DISTRIBUTE DATA INTO DAYS
     ========================= */
  for (const p of current) {
    const dayNumber = Number(p.x);
    const idx = dayIndexFromDayNumber(dayNumber);
    const value = Number(p.y) || 0;

    buckets[idx].sum += value;
    buckets[idx].count += 1;
  }
  /* =========================
   BUILD FINAL POINTS
   ========================= */
  const points = DOW.map((d, idx) => {
    const { sum, count } = buckets[idx];
    const y = mode === "sum" ? sum : count ? sum / count : 0;

    /* =========================
       RETURN RESULT
       ========================= */
    return {
      x: d.label,
      y: Math.round(y),
    }
  })


  return {
    currency: raw?.currency || "EUR",
    points,
  };
}

export default Week
