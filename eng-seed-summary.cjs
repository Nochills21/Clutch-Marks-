const c = require(".freebuff/content-english-igcse.cjs");
const keys = Object.keys(c);
console.log("exports keys:", keys);
keys.forEach(k => {
  const v = c[k];
  if (Array.isArray(v)) {
    console.log(`${k}: array, ${v.length} topics`);
    v.forEach((t, i) => {
      const name = typeof t === "string" ? t : (t.name || (Array.isArray(t) ? t[0] : "?"));
      const qs = Array.isArray(t.questions) ? t.questions.length : (typeof t === "string" ? 0 : "?");
      console.log(`  [${i}] ${name} | questions: ${qs}`);
    });
  } else {
    console.log(`${k}: type=${typeof v}, not an array; keys=${Object.keys(v).slice(0,10).join(", ")}`);
  }
});
