// 「相手のデジモン1体を自分のデジモンとテイマー1体ごとに、DP-3000」(AD1-016 アタック時): アタック中でも数の確認が見えて、決定でDPが下がる
import { page, ev, errs, browser } from '../head.mjs';
await page.waitForTimeout(1500);
const pi = await ev('practiceState.turn.playerIndex'); const O1 = 1 - pi;
const o = {};
await ev(`(() => { const P=practiceState.players[${pi}], O=practiceState.players[${O1}];
 practiceState.turn.phase='main'; P.battle=[{cards:['AD1-016']},{cards:['BT1-009']},{cards:['BT12-092']}]; P.hand=[]; P.trash=[]; O.battle=[{cards:['BT1-010'],rested:true}];
 renderPracticeBoard(); practiceState.viewingIndex=${pi}; clearEffectQueue(); renderEffectPanel(); declareAttack(P.battle[0]); })()`);
await page.waitForTimeout(500);
await page.click('button:visible:has-text("相手プレイヤーへ")'); await page.waitForTimeout(800);
o.before = await ev(`getEffectiveDP(practiceState.players[${O1}].battle[0])`);
await page.click('button:visible:has-text("DP-3000")'); await page.waitForTimeout(300);
if (!(await ev('!!fieldPickMode'))) { await page.click('button:visible:has-text("DP-3000")'); await page.waitForTimeout(300); } // 「その後」は2回押しで実行
await ev(`(() => { fieldPickMode.selected=[practiceState.players[${O1}].battle[0]]; finishFieldPick(); })()`); await page.waitForTimeout(300);
o.title = await ev('attackBarState && attackBarState.title');
await page.click('#attackBar button:visible:has-text("決定")', { timeout: 3000 }); await page.waitForTimeout(300);
o.after = await ev(`getEffectiveDP(practiceState.players[${O1}].battle[0])`);
o.ok_count = /× 3 = DP-9000/.test(o.title || '');
o.ok_dp = o.before - o.after === 9000;
const ng = Object.entries(o).filter(([k, x]) => k.startsWith('ok_') && x !== true).map(([k]) => k);
console.log(JSON.stringify(o));
await browser.close(); console.log(ng.length ? ng : errs);
