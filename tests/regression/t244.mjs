// 「〜1体を消滅させる。この効果で消滅しなかったなら、B」(BT21-098): 回避で残ったらBを押せる。本当に消滅したらBは押せない
import { page, ev, errs, browser, banner } from '../head.mjs';
const pi = await ev('practiceState.turn.playerIndex'), O=1-pi;
await ev(`(() => { const P=practiceState.players[${pi}], Q=practiceState.players[${O}];
 P.battle=[{cards:['BT1-009']}]; Q.battle=[{cards:['BT13-023']}]; Q.security=['BT1-010','BT1-010','BT1-010'];
 clearEffectQueue(); renderPracticeBoard(); practiceState.viewingIndex=${pi};
 window.__e={ownerIndex:${pi}, cardNumber:'BT21-098', cardName:'ラグナロク・キャノン', field:'effect', lineIndex:0, text:'【メイン】最も登場コストの低い相手のデジモン1体を消滅させる。この効果で消滅しなかったなら、相手のセキュリティが1枚になるように上から破棄する。', timing:'メイン', event:'t'}; })()`);
const hs = () => ev(`effectHandlersWithConds(window.__e).handlers.map(h=>(h.condNg?'NG:':'')+h.label).join(' / ')`);
const o={}; o.h0=await hs();
await ev(`effectHandlersWithConds(window.__e).handlers.find(h=>/消滅/.test(h.label)).run()`); await page.waitForTimeout(300);
o.ban=await banner(); o.fp=await ev('!!fieldPickMode');
if (o.fp) { await ev(`(() => { fieldPickMode.selected=[practiceState.players[${O}].battle[0]]; finishFieldPick(); })()`); await page.waitForTimeout(300); }
o.ui = await page.evaluate(() => [...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.innerText.trim()).filter(t=>/回避|消滅/.test(t)));
await page.click('button:visible:has-text("回避(レストして回避)")'); await page.waitForTimeout(300);
o.after = await hs(); o.still = await ev(`practiceState.players[${O}].battle.length`);
// 回避せずにそのまま消滅 → Bは押せない
await ev(`(() => { const Q=practiceState.players[${O}]; Q.battle=[{cards:['BT13-023']}]; delete window.__e.exclClick; delete window.__e.exclSnap; renderPracticeBoard(); })()`);
await ev(`effectHandlersWithConds(window.__e).handlers.find(h=>/消滅/.test(h.label)).run()`); await page.waitForTimeout(300);
await ev(`(() => { fieldPickMode.selected=[practiceState.players[${O}].battle[0]]; finishFieldPick(); })()`); await page.waitForTimeout(300);
await page.click('button:visible:has-text("そのまま消滅させる")'); await page.waitForTimeout(300);
o.destroyed = await hs(); o.gone = await ev(`practiceState.players[${O}].battle.length`);
o.ok = o.still === 1 && !/NG:/.test(o.after) && o.gone === 0 && /NG:🛡/.test(o.destroyed);
console.log(JSON.stringify(o)); await browser.close(); console.log(o.ok ? errs : ['ng']);
