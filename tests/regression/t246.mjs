// ≪貫通≫でも≪Sアタック-1≫などでチェック枚数が0枚以下なら、セキュリティチェックしない(16-7-5 / 16-4-4)
import { page, ev, errs, browser } from '../head.mjs';
const w = (ms = 500) => page.waitForTimeout(ms);
const v = await ev('practiceState.turn.playerIndex'), O = 1 - v, P = (i) => `practiceState.players[${i}]`;
const run = async (minus) => {
  await ev(`(() => { practiceState.viewingIndex=${v}; practiceState.turn.phase='main';
    ${P(v)}.battle=[{cards:['BT1-019'], rested:false, enteredTurn:-5, pierceOverride:true${minus ? `, sAttackBonus: ${-minus}` : ''}}];
    ${P(O)}.battle=[]; ${P(O)}.security=['BT1-010','BT1-010','BT1-010']; clearEffectQueue(); renderPracticeBoard(); })()`); await w(300);
  await ev(`declareAttack(${P(v)}.battle[0])`); await w();
  await ev(`(() => { clearEffectQueue(); attackState.defenderOwner = ${P(O)}; renderEffectPanel(); triggerPierceThenEndAttack(true); })()`); await w();
  return { sec: await ev(`${P(O)}.security.length`), checking: await ev('!!(attackState && attackState.checkingSecurity)'), bonus: await ev('typeof currentSAttackBonus === "function" && attackState ? currentSAttackBonus() : null'), toast: await ev('toastEl.textContent') };
};
const o = {};
o.normal = await run(0);
await ev('typeof endAttack === "function" && attackState && endAttack()').catch(() => {}); await ev('closeZonePopup && closeZonePopup()').catch(() => {});
o.minus = await run(1);
o.ok = /0枚のため/.test(o.minus.toast) && o.minus.sec === 3 && !/0枚のため/.test(o.normal.toast);
console.log(JSON.stringify(o));
await browser.close(); console.log(o.ok ? errs : ['ng']);
