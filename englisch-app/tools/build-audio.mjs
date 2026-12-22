// Erzeugt den Ton für alle Sätze aus content.js (macOS-Stimmen + ffmpeg).
// Aufruf im App-Ordner:  node tools/build-audio.mjs
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import vm from "node:vm";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/%20/g, " ")), "..");
const FFMPEG = fs.existsSync("/opt/homebrew/bin/ffmpeg") ? "/opt/homebrew/bin/ffmpeg" : "ffmpeg";
const VOICE_YOU = "Samantha";   // ihre Sätze
const VOICE_THEM = "Daniel";    // die andere Person im Dialog
const RATE = 165, RATE_SLOW = 105;

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "content.js"), "utf8"), sandbox);
const content = sandbox.window.CONTENT;

const hash = (t) => createHash("sha1").update(t).digest("hex").slice(0, 10);
const known = new Set();
const jobs = new Map(); // key -> { text, voice, rate, pack }
const map = {};
const problems = [];

for (const sit of content) {
  for (const les of sit.lessons) {
    for (const it of les.items) known.add(it.en);
  }
}
for (const sit of content) {
  for (const les of sit.lessons) {
    const add = (text, role) => {
      const h = hash(text);
      map[text] = h;
      const suffix = role === "them" ? "m" : "f";
      const voice = role === "them" ? VOICE_THEM : VOICE_YOU;
      if (!jobs.has(`${h}-${suffix}`)) {
        jobs.set(`${h}-${suffix}`, { text, voice, rate: RATE, pack: sit.id });
        jobs.set(`${h}-${suffix}s`, { text, voice, rate: RATE_SLOW, pack: sit.id });
      }
    };
    for (const it of les.items) add(it.en, "you");
    for (const turn of les.dialog || []) {
      if (turn.them) add(turn.them, "them");
      if (turn.you) {
        for (const t of [turn.you, ...(turn.wrong || [])]) {
          if (!known.has(t)) problems.push(`${les.id}: "${t}" steht in keinem "items"`);
        }
      }
    }
  }
}
if (problems.length) {
  console.error("Bitte zuerst korrigieren:\n" + problems.join("\n"));
  process.exit(1);
}

const cacheDir = path.join(os.homedir(), "Library", "Caches", "englisch-app-audio");
fs.mkdirSync(cacheDir, { recursive: true });
fs.mkdirSync(path.join(root, "audio"), { recursive: true });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "englisch-audio-"));

const packs = {};
let made = 0;
for (const [key, job] of jobs) {
  const mp3 = path.join(cacheDir, `${key}.mp3`);
  if (!fs.existsSync(mp3)) {
    const aiff = path.join(tmp, `${key}.aiff`);
    execFileSync("say", ["-v", job.voice, "-r", String(job.rate), "-o", aiff, job.text]);
    execFileSync(FFMPEG, ["-y", "-loglevel", "error", "-i", aiff,
      "-af", "adelay=120,apad=pad_dur=0.25,loudnorm=I=-17:TP=-1.5",
      "-ac", "1", "-ar", "24000", "-c:a", "libmp3lame", "-b:a", "48k", mp3]);
    made++;
  }
  (packs[job.pack] ||= {})[key] = fs.readFileSync(mp3).toString("base64");
}

// alte Pakete entfernen, neue schreiben
for (const f of fs.readdirSync(path.join(root, "audio"))) fs.rmSync(path.join(root, "audio", f));
let bytes = 0;
const packFiles = [];
for (const [id, clips] of Object.entries(packs)) {
  const file = `audio/${id}.json`;
  const data = JSON.stringify(clips);
  fs.writeFileSync(path.join(root, file), data);
  bytes += data.length;
  packFiles.push(file);
}
const silent = path.join(tmp, "silent.mp3");
execFileSync(FFMPEG, ["-y", "-loglevel", "error", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", "0.2",
  "-c:a", "libmp3lame", "-b:a", "32k", silent]);
fs.writeFileSync(path.join(root, "audio-map.js"),
  "window.AUDIO_MAP = " + JSON.stringify(map) + ";\nwindow.AUDIO_PACKS = " + JSON.stringify(packFiles) +
  ";\nwindow.AUDIO_SILENT = \"data:audio/mpeg;base64," + fs.readFileSync(silent).toString("base64") + "\";\n");

const core = ["./", "index.html", "style.css", "app.js", "content.js", "audio-map.js",
  "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
fs.writeFileSync(path.join(root, "precache.json"), JSON.stringify([...core, ...packFiles]));
fs.rmSync(tmp, { recursive: true, force: true });

console.log(`${jobs.size} Tonspuren (${made} neu), ${packFiles.length} Pakete, ${(bytes / 1e6).toFixed(1)} MB`);
