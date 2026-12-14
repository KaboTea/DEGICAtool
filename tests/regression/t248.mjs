// 「相手は自身の手札1枚をセキュリティの下に置く。その後、相手のセキュリティを上から1枚破棄する」(BT24-016 ほか)
import { page, ev, errs, browser } from '../head.mjs';
const pi = await ev('practiceState.turn.playerIndex'), O = 1 - pi;
const o = await ev(`(() => { const P=practiceState.players[${pi}], Q=practiceState.players[${O}];
  P.battle=[{cards:['BT24-016']}]; Q.hand=['BT1-010','BT1-085']; Q.security=['BT1-009','BT1-009'];
  renderPracticeBoard(); practiceState.viewingIndex=${pi};
  const e={ownerIndex:${pi}, stackUid:ensureStackUid(P.battle[0]), cardNumber:'BT24-016', cardName:'ラミアモン', field:'effect', lineIndex:0,
    text:'【進化時】【アタック時】［ターンに1回］相手は自身の手札1枚をセキュリティの下に置く。その後、相手のセキュリティを上から1枚破棄する。', timing:'進化時', event:'t'};
  const hs = effectHandlersWithConds(e).handlers;
  const h = hs.find(h => /セキュリティの下に置く/.test(h.label));
  const r = { labels: hs.map(h => h.label) };
  if (h) h.run();
  return r; })()`);
await page.waitForTimeout(300);
await page.click('#cardDetailModal button:visible:has-text("BT1-085"), #cardDetailModal [data-i="1"]').catch(() => {});
await page.evaluate(() => { const items = [...document.querySelectorAll('#cardDetailModal .cmp-item, #cardDetailModal [data-idx]')]; if (items[1]) items[1].click(); });
await page.waitForTimeout(150);
await page.click('#cardDetailModal button:visible:has-text("セキュリティの下に置く")'); await page.waitForTimeout(300);
o.after = await ev(`({ hand: practiceState.players[${O}].hand.join(), sec: practiceState.players[${O}].security.map(cardEntryNum).join() })`);
o.ok = o.labels.some(l => /相手が手札1枚をセキュリティの下に置く/.test(l)) && o.after.hand.split(',').length === 1 && o.after.sec.split(',').length === 3;
console.log(JSON.stringify(o));
await browser.close(); console.log(o.ok ? errs : ['ng']);
