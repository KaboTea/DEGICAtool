// 「相手のデジモン/テイマー1体をレストさせる。相手のターン終了まで、そのデジモン/テイマーはアクティブにならない」(ST24-10 ほか): レストと一緒にロックが付く
import { page, ev, errs, browser } from '../head.mjs';
const pi = await ev('practiceState.turn.playerIndex'), O = 1 - pi;
const o = await ev(`(() => { const P=practiceState.players[${pi}], Q=practiceState.players[${O}];
  P.battle=[{cards:['ST24-10']}]; Q.battle=[{cards:['BT1-010']},{cards:['BT1-085']}];
  const txt = '【登場時】【進化時】【アタック時】[ターン1回]相手のデジモン/テイマー1体をレストさせる。相手のターン終了まで、そのデジモン/テイマーはアクティブにならない。その後、自分のテイマーの下にある裏向きのカードを下から2枚破棄することで、このデジモンを手札の特徴「セイバーズ」を持つデジモンカードにコストを支払わず進化できる。';
  const e={ownerIndex:${pi}, stackUid:ensureStackUid(P.battle[0]), cardNumber:'ST24-10', cardName:'ライラモン', field:'effect', lineIndex:0, text:txt, timing:'登場時', event:'t'};
  const r = { labels: effectHandlersWithConds(e).handlers.map(h => h.label) };
  const forms = ['相手のデジモン1体をレストさせる。次の相手のアクティブフェイズでは、そのデジモンはアクティブにならない。',
    '相手のデジモン1体をレストさせる。そのデジモンは次の相手のアクティブフェイズではアクティブにならない。',
    '相手のデジモン1体をレストさせ、そのデジモンは次の相手のアクティブフェイズではアクティブにならない。',
    '相手のデジモン1体をレストさせる。相手のターン終了まで、そのデジモンはアクティブにならない。'];
  r.forms = forms.map(t => JSON.stringify(parseTargetActions('【登場時】' + t)[0].action.locks || []));
  r.plain = JSON.stringify(parseTargetActions('【登場時】相手のデジモン1体をレストさせる。')[0].action.locks || []);
  return r; })()`);
o.ok = o.labels.some(l => /デジモン\/テイマー1体をレスト・🔒アクティブにならない/.test(l)) && o.forms.every(x => x === '["noActive"]') && o.plain === '[]';
console.log(JSON.stringify(o));
await browser.close(); console.log(o.ok ? errs : ['ng']);
