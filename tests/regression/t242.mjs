// 「相手の手札が8枚以上なら、相手の手札が7枚になるように見ないでデッキの下に戻すことで、相手のセキュリティを上から1枚デッキの下に戻す」(BT27-035)
// 代償を払って手札が7枚になっても、後ろの処理はできる。条件を満たさない(7枚以下)ときは代償から押せない
import { page, ev, errs, browser } from '../head.mjs';
const pi = await ev('practiceState.turn.playerIndex'), O = 1 - pi;
const o = await ev(`(() => { const P=practiceState.players[${pi}], Q=practiceState.players[${O}];
  P.battle=[{cards:['BT27-035']}]; Q.hand=Array(9).fill('BT1-010');
  const e={ownerIndex:${pi}, stackUid:ensureStackUid(P.battle[0]), cardNumber:'BT27-035', cardName:'ミラージュガオガモン', field:'effect', lineIndex:0,
    text:'【進化時】【アタック時】相手の手札が8枚以上なら、相手の手札が7枚になるように見ないでデッキの下に戻すことで、相手のセキュリティを上から1枚デッキの下に戻す。', timing:'進化時', event:'t'};
  const lab = () => effectHandlersWithConds(e).handlers.map(h => (h.condNg ? 'NG:' : '') + (h.isCost ? '[cost]' : '') + h.label);
  const r = { before: lab() };
  effectHandlersWithConds(e).handlers.find(h => h.isCost).run();
  r.hand = Q.hand.length; r.paid = !!e.costPaid; r.after = lab();
  const e2 = Object.assign({}, e, { costPaid: false }); Q.hand = Array(7).fill('BT1-010');
  r.low = effectHandlersWithConds(e2).handlers.map(h => (h.condNg ? 'NG:' : '') + (h.isCost ? '[cost]' : '') + h.label);
  return r; })()`);
o.ok = !/NG/.test(o.before[0]) && /NG/.test(o.before[1]) && o.hand === 7 && o.paid && o.after.every(x => !/^NG/.test(x)) && o.low.every(x => /^NG/.test(x));
console.log(JSON.stringify(o));
await browser.close(); console.log(o.ok ? errs : ['ng']);
