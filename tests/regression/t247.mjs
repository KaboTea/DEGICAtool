// 「自分の手札から、特徴「セイバーズ」を持つ登場/使用コスト3以下のカード1枚を〜登場/使用できる。レスト状態のデジモン/テイマー1体ごとに、この効果の登場/使用コスト上限+1」(BT26-049)
import { page, ev, errs, browser } from '../head.mjs';
const pi = await ev('practiceState.turn.playerIndex'), O = 1 - pi;
const txt = await ev(`engineStripNotes(cardIndexByNumber.get('BT26-049').effect || '').split('\\n').find(l => /上限\\+1/.test(l))`);
const o = { txt };
o.res = await ev(`(() => { const P=practiceState.players[${pi}], Q=practiceState.players[${O}];
  P.battle=[{cards:['BT26-049']},{cards:['BT1-085'],rested:true}]; Q.battle=[{cards:['BT1-010'],rested:true},{cards:['BT1-010']}];
  P.hand=['BT25-087','BT25-096','BT1-010']; renderPracticeBoard(); practiceState.viewingIndex=${pi};
  const e={ownerIndex:${pi}, stackUid:ensureStackUid(P.battle[0]), cardNumber:'BT26-049', cardName:'ロゼモン', field:'effect', lineIndex:0, text:${JSON.stringify(txt)}, timing:'登場時', event:'t'};
  const h = effectHandlersWithConds(e).handlers.find(h => /手札から登場\\/使用/.test(h.label));
  if (!h) return null; h.run(); return { label: h.label, toast: toastEl.textContent }; })()`);
await page.waitForTimeout(300);
o.list = await page.evaluate(() => [...document.querySelectorAll('.eep-go')].map(b => b.parentElement.parentElement.innerText.replace(/\s+/g, ' ').slice(0, 14)));
// レスト2体 → 上限3+2=5: トーマ(4)・蜃気楼の獣騎士(5)が選べる
o.ok = o.res && /上限\+1/.test(o.res.label) && /が2体なので、コスト上限\+2/.test(o.res.toast) && o.list.some(x => /蜃気楼/.test(x)) && o.list.some(x => /トーマ/.test(x));
console.log(JSON.stringify(o));
await browser.close(); console.log(o.ok ? errs : ['ng']);
