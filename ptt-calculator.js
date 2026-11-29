export function pttCal(constant, score, trackComplete = true) {
    let ptt;

    if (score >= 10_000_000) {
        ptt = constant + 2.0;
    } else if (score >= 9_800_000) {
        ptt = constant + 1.0 + (score - 9_800_000) / 200_000;
    } else {
        ptt = Math.max(0, constant + (score - 9_500_000) / 300_000);
    }

    // TRACK COMPLETE ボーナス
    if (trackComplete) {
        ptt += 0.2;
    }

    return ptt;
}

document.querySelector("#ptt-pm").textContent = pttCal(10.5, 10_000_000, true);
document.querySelector("#ptt-explus").textContent = pttCal(10.5, 9_900_000, true);
document.querySelector("#ptt-ex").textContent = pttCal(10.5, 9_800_000, true);