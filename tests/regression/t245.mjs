// 「自分の手札から、特徴「セイバーズ」を持つ登場/使用コスト5以下のカード1枚をコストを支払わず登場/使用できる」(ST24-06 ほか):
// デジモン/テイマーは登場、オプションは使用を選べる
import { page, ev, errs, browser } from '../head.mjs';
const pi = await ev('practiceState.turn.playerIndex');
const sav = await ev(`[...cardIndexByNumber.values()].find(c=>c.category==='digimon'&&!c.dual&&/セイバーズ/.test(c.type||'')&&c.play_cost<=5).number`);
const open = (pickNum) => ev(`(() => { const P=practiceState.players[${pi}];
  P.battle=[{cards:['ST24-06']}]; P.hand=['${sav}','BT25-087','BT25-096','BT1-010'];
  renderPracticeBoard(); practiceState.viewingIndex=${pi};
  const e={ownerIndex:${pi}, stackUid:ensureStackUid(P.battle[0]), cardNumber:'ST24-06', cardName:'ライズグレイモン', field:'effect', lineIndex:0,
    text:'【登場時】自分の手札から、特徴「セイバーズ」を持つ登場/使用コスト5以下のカード1枚をコストを支払わず登場/使用できる。', timing:'登場時', event:'t'};
  const h = effectHandlersWithConds(e).handlers.find(h => /手札から登場\\/使用/.test(h.label));
  if (!h) return null; h.run(); return h.label; })()`);
const o = {};
o.label = await open();
await page.waitForTimeout(300);
o.list = await page.evaluate(() => [...document.querySelectorAll('.eep-go')].map(b => b.parentElement.parentElement.innerText.replace(/\s+/g, ' ').slice(0, 14)));
const pickAndRoute = async (name) => { const i = await page.evaluate((n) => { const b = [...document.querySelectorAll('.eep-go')].find(b => b.parentElement.parentElement.innerText.includes(n)); return b ? b.dataset.i : null; }, name);
  await page.click(`.eep-go[data-i="${i}"]`); await page.waitForTimeout(300);
  return ev(`evolveRouteModal.classList.contains('open') ? evolveRouteModal.innerText.split('\\n').slice(0, 2).join(' ') : null`); };
o.option = await pickAndRoute('蜃気楼');
await ev(`evolveRouteModal.classList.remove('open')`);
await open(); await page.waitForTimeout(300);
o.tamer = await pickAndRoute('トーマ');
o.ok = /登場\/使用/.test(o.label || '') && o.list.length === 3 && /を使用/.test(o.option || '') && /を登場/.test(o.tamer || '');
console.log(JSON.stringify(o));
await browser.close(); console.log(o.ok ? errs : ['ng']);
