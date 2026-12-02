document.getElementById('remove-setting').toggleAttribute("hidden", true);

import { pttCal } from "./ptt-calculator.js";

const $ = (sel) => document.querySelector(sel);

const DIFF_IMG = {
    pst: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' width='67.592' height='55.561' viewBox='0 0 67.592 55.561'%3E%3Cdefs%3E%3Cfilter id='Path_643' x='0' y='0' width='67.592' height='55.561' filterUnits='userSpaceOnUse'%3E%3CfeOffset dx='7' dy='7' input='SourceAlpha'/%3E%3CfeGaussianBlur stdDeviation='2.5' result='blur'/%3E%3CfeFlood flood-opacity='0.102'/%3E%3CfeComposite operator='in' in2='blur'/%3E%3CfeComposite in='SourceGraphic'/%3E%3C/filter%3E%3C/defs%3E%3Cg id='Group_666' data-name='Group 666' transform='translate(0.5 0.5)'%3E%3Cg transform='matrix(1, 0, 0, 1, -0.5, -0.5)' filter='url(%23Path_643)'%3E%3Cpath id='Path_643-2' data-name='Path 643' d='M1235.792,1461.23h-12.031l-20.281,20.281,20.281,20.281h12.031l20.281-20.281Z' transform='translate(-1202.98 -1460.73)' fill='%235CBAD3'/%3E%3C/g%3E%3Cpath id='Path_646' data-name='Path 646' d='M1207.233,1512.97l8.474-12.023-12.226,12.226,20.281,20.281h12.031l-9.293-3.853Z' transform='translate(-1203.481 -1492.892)' fill='%23328AA0'/%3E%3C/g%3E%3C/svg%3E",
    prs: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' width='67.592' height='55.561' viewBox='0 0 67.592 55.561'%3E%3Cdefs%3E%3Cfilter id='Path_643' x='0' y='0' width='67.592' height='55.561' filterUnits='userSpaceOnUse'%3E%3CfeOffset dx='7' dy='7' input='SourceAlpha'/%3E%3CfeGaussianBlur stdDeviation='2.5' result='blur'/%3E%3CfeFlood flood-opacity='0.102'/%3E%3CfeComposite operator='in' in2='blur'/%3E%3CfeComposite in='SourceGraphic'/%3E%3C/filter%3E%3C/defs%3E%3Cg id='Group_666' data-name='Group 666' transform='translate(0.5 0.5)'%3E%3Cg transform='matrix(1, 0, 0, 1, -0.5, -0.5)' filter='url(%23Path_643)'%3E%3Cpath id='Path_643-2' data-name='Path 643' d='M1235.792,1461.23h-12.031l-20.281,20.281,20.281,20.281h12.031l20.281-20.281Z' transform='translate(-1202.98 -1460.73)' fill='%23B5C76F'/%3E%3C/g%3E%3Cpath id='Path_646' data-name='Path 646' d='M1207.233,1512.97l8.474-12.023-12.226,12.226,20.281,20.281h12.031l-9.293-3.853Z' transform='translate(-1203.481 -1492.892)' fill='%238C9B51'/%3E%3C/g%3E%3C/svg%3E",
    ftr: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' width='67.592' height='55.561' viewBox='0 0 67.592 55.561'%3E%3Cdefs%3E%3Cfilter id='Path_643' x='0' y='0' width='67.592' height='55.561' filterUnits='userSpaceOnUse'%3E%3CfeOffset dx='7' dy='7' input='SourceAlpha'/%3E%3CfeGaussianBlur stdDeviation='2.5' result='blur'/%3E%3CfeFlood flood-opacity='0.102'/%3E%3CfeComposite operator='in' in2='blur'/%3E%3CfeComposite in='SourceGraphic'/%3E%3C/filter%3E%3C/defs%3E%3Cg id='Group_666' data-name='Group 666' transform='translate(0.5 0.5)'%3E%3Cg transform='matrix(1, 0, 0, 1, -0.5, -0.5)' filter='url(%23Path_643)'%3E%3Cpath id='Path_643-2' data-name='Path 643' d='M1235.792,1461.23h-12.031l-20.281,20.281,20.281,20.281h12.031l20.281-20.281Z' transform='translate(-1202.98 -1460.73)' fill='%23814370'/%3E%3C/g%3E%3Cpath id='Path_646' data-name='Path 646' d='M1207.233,1512.97l8.474-12.023-12.226,12.226,20.281,20.281h12.031l-9.293-3.853Z' transform='translate(-1203.481 -1492.892)' fill='%23772F63'/%3E%3C/g%3E%3C/svg%3E",
    etr: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' width='67.592' height='55.561' viewBox='0 0 67.592 55.561'%3E%3Cdefs%3E%3Cfilter id='Path_643' x='0' y='0' width='67.592' height='55.561' filterUnits='userSpaceOnUse'%3E%3CfeOffset dx='7' dy='7' input='SourceAlpha'/%3E%3CfeGaussianBlur stdDeviation='2.5' result='blur'/%3E%3CfeFlood flood-opacity='0.102'/%3E%3CfeComposite operator='in' in2='blur'/%3E%3CfeComposite in='SourceGraphic'/%3E%3C/filter%3E%3C/defs%3E%3Cg id='Group_666' data-name='Group 666' transform='translate(0.5 0.5)'%3E%3Cg transform='matrix(1, 0, 0, 1, -0.5, -0.5)' filter='url(%23Path_643)'%3E%3Cpath id='Path_643-2' data-name='Path 643' d='M1235.792,1461.23h-12.031l-20.281,20.281,20.281,20.281h12.031l20.281-20.281Z' transform='translate(-1202.98 -1460.73)' fill='%238A7AA5'/%3E%3C/g%3E%3Cpath id='Path_646' data-name='Path 646' d='M1207.233,1512.97l8.474-12.023-12.226,12.226,20.281,20.281h12.031l-9.293-3.853Z' transform='translate(-1203.481 -1492.892)' fill='%23675781'/%3E%3C/g%3E%3C/svg%3E",
    byd: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' width='67.592' height='55.561' viewBox='0 0 67.592 55.561'%3E%3Cdefs%3E%3Cfilter id='Path_643' x='0' y='0' width='67.592' height='55.561' filterUnits='userSpaceOnUse'%3E%3CfeOffset dx='7' dy='7' input='SourceAlpha'/%3E%3CfeGaussianBlur stdDeviation='2.5' result='blur'/%3E%3CfeFlood flood-opacity='0.102'/%3E%3CfeComposite operator='in' in2='blur'/%3E%3CfeComposite in='SourceGraphic'/%3E%3C/filter%3E%3C/defs%3E%3Cg id='Group_666' data-name='Group 666' transform='translate(0.5 0.5)'%3E%3Cg transform='matrix(1, 0, 0, 1, -0.5, -0.5)' filter='url(%23Path_643)'%3E%3Cpath id='Path_643-2' data-name='Path 643' d='M1235.792,1461.23h-12.031l-20.281,20.281,20.281,20.281h12.031l20.281-20.281Z' transform='translate(-1202.98 -1460.73)' fill='%23BF0D25'/%3E%3C/g%3E%3Cpath id='Path_646' data-name='Path 646' d='M1207.233,1512.97l8.474-12.023-12.226,12.226,20.281,20.281h12.031l-9.293-3.853Z' transform='translate(-1203.481 -1492.892)' fill='%23A0303F'/%3E%3C/g%3E%3C/svg%3E",
    ins: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' width='67.592' height='55.561' viewBox='0 0 67.592 55.561'%3E%3Cdefs%3E%3Cfilter id='Path_643' x='0' y='0' width='67.592' height='55.561' filterUnits='userSpaceOnUse'%3E%3CfeOffset dx='7' dy='7' input='SourceAlpha'/%3E%3CfeGaussianBlur stdDeviation='2.5' result='blur'/%3E%3CfeFlood flood-opacity='0.102'/%3E%3CfeComposite operator='in' in2='blur'/%3E%3CfeComposite in='SourceGraphic'/%3E%3C/filter%3E%3C/defs%3E%3Cg id='Group_666' data-name='Group 666' transform='translate(0.5 0.5)'%3E%3Cg transform='matrix(1, 0, 0, 1, -0.5, -0.5)' filter='url(%23Path_643)'%3E%3Cpath id='Path_643-2' data-name='Path 643' d='M1235.792,1461.23h-12.031l-20.281,20.281,20.281,20.281h12.031l20.281-20.281Z' transform='translate(-1202.98 -1460.73)' fill='%234543C0'/%3E%3C/g%3E%3Cpath id='Path_646' data-name='Path 646' d='M1207.233,1512.97l8.474-12.023-12.226,12.226,20.281,20.281h12.031l-9.293-3.853Z' transform='translate(-1203.481 -1492.892)' fill='%2317274F'/%3E%3C/g%3E%3C/svg%3E",

}; // ← ◆ロゴの実際のパスに後で直す

const DIFF_COLOR = {
    pst: "#5CBAD3", prs: "#B5C76F", ftr: "#814370",
    etr: "#8A7AA5", byd: "#BF0D25", ins: "#4543C0",
};

const SCORES = { pm: 10_000_000, explus: 9_900_000, ex: 9_800_000 };

const levelToNumber = (lv) => parseFloat(lv) + (lv.endsWith("+") ? 0.5 : 0);

let charts = []; // 1譜面=1要素

async function loadCharts() {
    try {
        const manifest = await fetch("data/manifest.json").then((r) => r.json());
        const packs = await Promise.all(
            manifest.packs.map((p) => fetch(`data/${p.file}`).then((r) => r.json()))
        );
        charts = packs.flatMap((pack) =>
            pack.songs
                .filter((s) => !s.removed)
                .flatMap((song) =>
                    Object.entries(song.difficulty).map(([diff, d]) => {
                        const level = typeof d === "string" ? d : d.level;
                        return {
                            song,
                            diff,
                            level,
                            constant: d.constant ?? levelToNumber(level),
                            estimated: d.constant === undefined,
                            packId: pack.id,
                            packName: pack.name,
                        };
                    })
                )
        );
        console.log(`${charts.length} 譜面を読み込みました`);
    } catch (error) {
        console.error("Failed to load charts.", error);
    }
}

function filtered() {
    const useConst = $("#cond-const-enabled").checked;
    const min = parseFloat($("#cond-const-min").value);
    const max = parseFloat($("#cond-const-max").value);
    const diffs = [...document.querySelectorAll('[name="condition-difficultType-check"]:checked')]
        .map((el) => el.value);

    return charts.filter((c) => {
        if (useConst && !Number.isNaN(min) && c.constant < min) return false;
        if (useConst && !Number.isNaN(max) && c.constant > max) return false;
        if (diffs.length && !diffs.includes(c.diff)) return false;
        return true;
    });
}

function show(c) {
    $("#songname").textContent = c.song.title;
    $("#difficultType").src = DIFF_IMG[c.diff];
    $("#difficultType").alt = c.diff.toUpperCase();
    const badge = $("#diff-badge");
    badge.style.setProperty("--diff-color", DIFF_COLOR[c.diff]);
    $("#diff-label").textContent = c.diff.toUpperCase();
    $("#difficulty").textContent = c.level;
    $("#data-composer").textContent = c.song.composer;
    $("#data-pack").textContent = c.packName;

    const mark = c.estimated ? "(概算)" : "";
    const fmt = (score) => pttCal(c.constant, score).toFixed(2) + mark;
    $("#ptt-pm").textContent = fmt(SCORES.pm);
    $("#ptt-explus").textContent = fmt(SCORES.explus);
    $("#ptt-ex").textContent = fmt(SCORES.ex);
}

function draw() {
    const list = filtered();
    if (list.length === 0) {
        alert("条件に合う譜面がありません");
        return;
    }
    show(list[Math.floor(Math.random() * list.length)]);
}

await loadCharts();
$("#draw").addEventListener("click", draw);