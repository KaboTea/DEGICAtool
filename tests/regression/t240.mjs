// 「【アタック時】[ターン1回]お互いは≪1ドロー≫」(BT25-021 ほか): ボタン1つで自分も相手も1枚引く
import { page, ev, errs, browser } from '../head.mjs';
const pi = await ev('practiceState.turn.playerIndex');
const o = await ev(`(() => { const P=practiceState.players, me=${pi};
  const e = { ownerIndex: me, cardNumber: 'BT25-021', cardName: 'ガオモン', field: 'effect', text: '【アタック時】[ターン1回]お互いは≪1ドロー≫。' };
  const hs = drawHandlersFor(e); const r = { labels: hs.map(h => h.label) };
  const h0 = [P[0].hand.length, P[1].hand.length], d0 = [P[0].library.length, P[1].library.length];
  hs[0].run();
  r.handGain = [P[0].hand.length - h0[0], P[1].hand.length - h0[1]];
  r.deckLoss = [d0[0] - P[0].library.length, d0[1] - P[1].library.length];
  r.single = drawHandlersFor({ ownerIndex: me, text: '≪1ドロー≫。' }).map(h => h.label);
  return r; })()`);
o.ok = o.labels.length === 1 && /お互いに1枚/.test(o.labels[0]) && o.handGain.join() === '1,1' && o.deckLoss.join() === '1,1' && o.single.join() === '🃏 1枚ドロー';
console.log(JSON.stringify(o));
await browser.close(); console.log(o.ok ? errs : ['ng']);
