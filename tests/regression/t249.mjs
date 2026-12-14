// デュアルカードのオプション側の効果は「オプションカードの効果」(4-5-6-3)。「相手のデジモンの効果を受けない」では外れない
import { page, ev, errs, browser } from '../head.mjs';
const pi = await ev('practiceState.turn.playerIndex'), O = 1 - pi;
const o = await ev(`(() => { const P=practiceState.players[${pi}], Q=practiceState.players[${O}];
  P.battle=[{cards:['BT1-009']}]; const T={cards:['BT1-010'], resists:{ immuneOppDigimon: true }}; Q.battle=[T];
  const dual = cardIndexByNumber.get('ST24-07');
  const optTxt = engineStripNotes(dual.dual.effect).split('\\n').find(l => /【メイン】/.test(l));
  const digTxt = engineStripNotes(dual.effect || '').split('\\n').find(l => /相手/.test(l)) || '【進化時】相手のデジモン1体を消滅させる。';
  const eOpt = { ownerIndex:${pi}, cardNumber:'ST24-07', cardName:dual.name, field:'effect', text: optTxt };
  const eDualField = { ownerIndex:${pi}, cardNumber:'ST24-07', cardName:dual.name, field:'dual', text: optTxt };
  const eDig = { ownerIndex:${pi}, cardNumber:'ST24-07', cardName:dual.name, field:'effect', text: digTxt };
  const a = { type: 'destroy' };
  return { opt: resistBlockReason(T, a, ${pi}, 'ST24-07', eOpt), dualField: resistBlockReason(T, a, ${pi}, 'ST24-07', eDualField),
    dig: resistBlockReason(T, a, ${pi}, 'ST24-07', eDig), plainDigimon: resistBlockReason(T, a, ${pi}, 'BT1-009', { ownerIndex:${pi}, cardNumber:'BT1-009', field:'effect', text:'【登場時】相手のデジモン1体を消滅させる。' }) }; })()`);
o.ok = o.opt === null && o.dualField === null && /デジモンの効果を受けない/.test(o.dig || '') && /デジモンの効果を受けない/.test(o.plainDigimon || '');
console.log(JSON.stringify(o));
await browser.close(); console.log(o.ok ? errs : ['ng']);
