// fill-pack.js  実行: node fill-pack.js
const fs = require("fs");

const high = JSON.parse(fs.readFileSync("../data/chart-const/high.json", "utf8"));
const low = JSON.parse(fs.readFileSync("../data/chart-const/low.json", "utf8"));

// slug → pack の対応表(上のJSONから)
const packOf = new Map();
for (const r of high) {
  if (r.pack && !packOf.has(r.slug)) packOf.set(r.slug, r.pack);
}

// 任意: パック一覧から作った曲JSON(slugとpackを持つ)があればそちらを優先
// data/manifest.json があれば読み込んで上書き
try {
  const manifest = JSON.parse(fs.readFileSync("../data/manifest.json", "utf8"));
  for (const p of manifest.packs) {
    const pack = JSON.parse(fs.readFileSync(`../data/${p.file}`, "utf8"));
    for (const s of pack.songs) {
      if (s.slug) packOf.set(s.slug, pack.name); // 正式なパック名で上書き
    }
  }
} catch {
  // manifest が無ければ上のJSONだけで進める
}

let filled = 0;
const missing = [];
for (const r of low) {
  if (r.pack) continue;
  const pack = packOf.get(r.slug);
  if (pack) {
    r.pack = pack;
    filled++;
  } else {
    missing.push(r.slug);
  }
}

fs.writeFileSync("../data/chart-const/constants-low-filled.json", JSON.stringify(low, null, 2));
console.log(`${filled} 件を埋めました`);
console.log(`埋まらなかった曲: ${new Set(missing).size} 曲`);
fs.writeFileSync("../data/chart-const/missing-pack.txt", [...new Set(missing)].join("\n"));