// ⭐ 代表カード: ボタンを押した間だけ☆が出て、選んで決定→保存すると一覧のプレビューがそのカードになる
import { page, ev, errs, browser } from '../head.mjs';
const o = {};
await page.click('.tab-btn[data-tab="deck"]'); await page.waitForTimeout(400);
await ev(`(() => { deckState = { id: null, eggs: {}, main: {}, src: null }; deckCoverPick = null;
  ['BT1-009','BT27-014','ST25-04'].forEach(n => { const c = cardIndexByNumber.get(n); adjustDeckCount(c, 1); adjustDeckCount(c, 1); });
  deckNameInput.value = '代表テスト'; renderDeckLists(); })()`);
const stars = () => page.evaluate(() => [...document.querySelectorAll('#mainList .deck-cover-star')].filter(x => x.offsetParent).length);
o.starsBefore = await stars();
o.btnVisible = await page.isVisible('#deckCoverBtn');
await page.click('#deckCoverBtn'); await page.waitForTimeout(200);
o.barVisible = await page.isVisible('#deckCoverBar');
o.starsPicking = await stars();
o.pmHidden = await page.evaluate(() => document.querySelectorAll('#mainList .dit-pm, #mainList .dli-stepper:not([style*="hidden"])').length === 0);
// やめる → 何も変わらない
await page.click('#mainList .deck-cover-star >> nth=1'); await page.click('#deckCoverCancel'); await page.waitForTimeout(150);
o.afterCancel = await ev('deckState.cover || null');
// 選んで決定
await page.click('#deckCoverBtn'); await page.waitForTimeout(150);
const target = await page.evaluate(() => { const t = [...document.querySelectorAll('#mainList .deck-img-tile')].find(x => /レプティリモン/.test(x.innerText)); t.querySelector('.deck-cover-star').click(); return true; });
await page.waitForTimeout(150);
o.onCount = await page.evaluate(() => document.querySelectorAll('#mainList .deck-cover-star.on').length);
await page.click('#deckCoverOk'); await page.waitForTimeout(150);
o.cover = await ev('deckState.cover');
o.starsAfter = await stars();
o.btnText = await page.textContent('#deckCoverBtn');
// 保存したデッキの中身と、一覧のプレビュー画像
o.saved = await ev(`deckObjFrom({ name: 'x', eggs: [], main: Object.entries(deckState.main).map(([number, count]) => ({ number, count })), cover: deckState.cover }, 'id1').cover`);
o.rep = await ev(`getDeckRepresentativeImage({ main: [{number:'BT1-009',count:2},{number:'${await ev('deckState.cover')}',count:2}], cover: '${await ev('deckState.cover')}' }) === cardIndexByNumber.get(deckState.cover).img`);
o.repRemoved = await ev(`getDeckRepresentativeImage({ main: [{number:'BT1-009',count:2}], cover: deckState.cover }) === cardIndexByNumber.get('BT1-009').img`);
o.ok = o.starsBefore === 0 && o.btnVisible && o.barVisible && o.starsPicking === 3 && o.pmHidden && o.afterCancel === null && o.onCount === 1
  && /^(BT27-014|ST25-04)$/.test(o.cover) && o.starsAfter === 0 && /代表：レプティリモン/.test(o.btnText) && o.saved === o.cover && o.rep && o.repRemoved;
console.log(JSON.stringify(o));
await browser.close(); console.log(o.ok ? errs : ['ng']);
