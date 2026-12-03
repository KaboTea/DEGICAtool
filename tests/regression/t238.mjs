// 「【自分のターン】メモリーが相手側の3以上の間、「ジェムモン」の記述があるこのデジモンをDP+3000」(ST25-01 の進化元効果)
import { page, ev, errs, browser } from '../head.mjs';
await page.waitForTimeout(1500);
const pi = await ev('practiceState.turn.playerIndex');
const dp = (mem, top) => ev(`(() => { const P=practiceState.players[${pi}];
  P.battle=[{cards:['ST25-01','BT27-013','${top}']}]; practiceState.memory = ${pi}===0 ? (${mem}) : -(${mem});
  return getEffectiveDP(P.battle[0]); })()`);
const o = {};
o.gem3 = await dp(3, 'BT27-014');   // ジェムモンの記述あり・相手側3
o.gem2 = await dp(2, 'BT27-014');   // 相手側2
o.gemOwn = await dp(-3, 'BT27-014'); // 自分側3
o.noGem3 = await dp(3, 'SD01-04');  // ジェムモンの記述なし
o.ok_on = o.gem3 - o.gem2 === 3000;
o.ok_own = o.gemOwn === o.gem2;
o.ok_noGem = o.noGem3 === 7000;
const ng = Object.entries(o).filter(([k, x]) => k.startsWith('ok_') && x !== true).map(([k]) => k);
console.log(JSON.stringify(o));
await browser.close(); console.log(ng.length ? ng : errs);
