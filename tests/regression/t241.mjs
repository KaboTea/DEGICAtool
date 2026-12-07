// 「自分のデジモンが特徴「セイバーズ」を持つデジモンカードに進化するとき、〜ことで、支払うコスト-1」(BT25-087)のボタンで進化しても、
// 手札からの普通の進化なので「効果で進化した」にはならない(効果で進化したときの誘発が出ない)
import { page, ev, errs, browser } from '../head.mjs';
const pi = await ev('practiceState.turn.playerIndex');
const o = {};
await ev(`(() => { const P=practiceState.players[${pi}];
  practiceState.turn.phase='main'; practiceState.memory = ${pi}===0 ? -5 : 5;
  P.battle=[{cards:[{n:'BT1-009',d:true},'BT25-087']},{cards:['BT25-021']}]; P.hand=['BT25-023']; P.raising=null;
  renderPracticeBoard(); practiceState.viewingIndex=${pi}; clearEffectQueue(); renderEffectPanel(); })()`);
o.mains = await ev(`getStackMainEffects(practiceState.players[${pi}].battle[0], ${pi}, 'battle').map(m => m.sourceLabel + ':' + m.text.slice(0, 40))`);
await ev(`useMainEffect(getStackMainEffects(practiceState.players[${pi}].battle[0], ${pi}, 'battle')[0])`);
await page.waitForTimeout(400);
o.btns = await page.evaluate(() => [...document.querySelectorAll('#effectPanel button')].filter(b => b.offsetParent).map(b => b.innerText.trim()).slice(0, 8));
await page.click('#effectPanel button:visible:has-text("代償")'); await page.waitForTimeout(400);
o.toast0 = await page.evaluate(() => document.getElementById('toastEl')?.innerText);
await page.click('#effectPanel button:visible:has-text("手札から進化")'); await page.waitForTimeout(400);
o.toast1 = await page.evaluate(() => document.getElementById('toastEl')?.innerText);
o.vis = await page.evaluate(() => [...document.querySelectorAll('button')].filter(b => b.offsetParent).map(b => b.innerText.trim()).filter(t=>/進化|登場|選/.test(t)).slice(0, 12));
o.after1 = await page.evaluate(() => [...document.querySelectorAll('button')].filter(b => b.offsetParent && b.closest('.modal, .detail-modal, #cardDetailModal, .zone-popup, [class*=picker]')).map(b => b.innerText.trim()).slice(0, 10));
await page.click('button:visible:text-is("🧬進化")'); await page.waitForTimeout(400);
o.em = await ev('!!evolveMode');
// 進化先の選択: ガオモンのスタック
await ev(`(() => { if (evolveMode) { performEvolve(practiceState.players[${pi}].battle[1]); finalizeEvolve(1); } })()`);
await page.waitForTimeout(500);
o.bar = await ev('attackBarState && attackBarState.title'); o.barBtns = await page.evaluate(() => [...document.querySelectorAll('#attackBar button')].map(b=>b.innerText.trim()));
o.top = await ev(`practiceState.players[${pi}].battle[1].cards.slice(-1)[0]`);
o.info = await ev(`JSON.stringify(practiceState.players[${pi}].battle[1].entryInfo || null)`);
o.ok = o.top === 'BT25-023' && JSON.parse(o.info) && JSON.parse(o.info).byEffect === false;
console.log(JSON.stringify(o));
await browser.close(); console.log(o.ok ? errs : ['ng']);
