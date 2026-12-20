import fs from "node:fs";

const dir = "students";
let ok = true;

if (fs.existsSync(dir)) {
  for (const file of fs.readdirSync(dir)) {
    const nameOk = file.endsWith(".json") && /^[a-z0-9.-]+$/.test(file);
    if (!nameOk) {
      console.log(`FAIL: ${file} - שם קובץ חייב אותיות קטנות, מספרים ומקף, ומסתיים ב-.json`);
      ok = false;
      continue;
    }
    const data = JSON.parse(fs.readFileSync(`${dir}/${file}`, "utf8"));
    if (!data.name || data.name.length > 20) {
      console.log(`FAIL: ${file} - שדה name חובה, עד 20 תווים`);
      ok = false;
    }
    if (!data.profession || data.profession.length > 40) {
      console.log(`FAIL: ${file} - שדה profession חובה, עד 40 תווים`);
      ok = false;
    }
    if (data.fun_fact && data.fun_fact.length > 60) {
      console.log(`FAIL: ${file} - שדה fun_fact אופציונלי, עד 60 תווים`);
      ok = false;
    }
    const text = JSON.stringify(data);
    const hasPersonalInfo = text.includes("@") || text.includes("http://") || text.includes("https://") || /[0-9]{2,3}-?[0-9]{7}/.test(text);
    if (hasPersonalInfo) {
      console.log(`FAIL: ${file} - אסור מייל, טלפון או קישור בכרטיס`);
      ok = false;
    }
  }
}

if (!ok) process.exit(1);
console.log("OK: כל הכרטיסים תקינים");
