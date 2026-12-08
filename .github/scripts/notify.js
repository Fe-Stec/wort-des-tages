// Schickt das heutige Wort des Tages als Push-Nachricht über ntfy.sh.
// Wird von .github/workflows/morgen.yml jeden Morgen gestartet.
const { wordForDate } = require("../../words.js");

const topic = process.env.NTFY_TOPIC;
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Berlin" }).format(new Date()); // JJJJ-MM-TT
const x = wordForDate(today);
const art = /^(der|die|das)/.test(x.art) ? x.art + " " : "";

fetch("https://ntfy.sh/", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    topic,
    title: "Wort des Tages: " + art + x.w,
    message: x.mean + "\n\n„" + x.ex.replace(/^„|“$/g, "") + "“",
    click: "https://fe-stec.github.io/wort-des-tages/",
    tags: ["books"],
  }),
}).then(r => { console.log(today, x.w, r.status); if (!r.ok) process.exit(1); });
