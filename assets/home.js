async function copyCommand(button) {
  const status = button.querySelector('.copyhint');
  try {
    await navigator.clipboard.writeText(button.dataset.copy);
    status.textContent = t('명령어 복사됨', 'Command copied');
  } catch {
    const range = document.createRange();
    range.selectNodeContents(button.querySelector('code'));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = t('선택된 명령어를 복사하세요', 'Copy the selected command');
  }
  clearTimeout(button.timer);
  button.timer = setTimeout(() => { status.textContent = ''; }, 2200);
}

const menu = document.querySelector('.menu');
function openMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  document.querySelector('.links').classList.toggle('open', open);
}
document.addEventListener('click', e => openMenu(menu.contains(e.target) && menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    openMenu(false);
    menu.focus();
  }
});

const buttons = document.querySelectorAll('[data-case]');
function showCase(key) {
  for (const button of buttons) {
    const active = button.dataset.case === key;
    button.setAttribute('aria-pressed', String(active));
    document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
  }
}
for (const button of buttons) button.onclick = () => showCase(button.dataset.case);
showCase(buttons[0].dataset.case);
const viewer = document.querySelector('#viewer');
for (const button of document.querySelectorAll('[data-zoom]')) {
  button.onclick = () => {
    const image = button.querySelector('img');
    viewer.querySelector('img').src = image.src;
    viewer.querySelector('img').alt = image.alt;
    viewer.querySelector('a').href = button.closest('.example').querySelector('a').href;
    viewer.showModal();
  };
}
viewer.onclick = e => {
  if (e.target === viewer || e.target.closest('button')) viewer.close();
};

const rules = document.querySelectorAll('.axm .axr');
const cards = [...document.querySelectorAll('.iwrap .ic')];
const searchBox = document.getElementById('filter');
const found = document.getElementById('found');
function moreButton(after, update) {
  const btn = document.createElement('button');
  btn.className = 'showmore';
  btn.type = 'button';
  after.after(btn);
  btn.onclick = () => {
    const collapsing = btn.getAttribute('aria-expanded') === 'true';
    update(btn);
    if (collapsing) after.scrollIntoView({block: 'center'});
  };
  return btn;
}
function moreLabel(btn, count, expanded) {
  btn.hidden = count <= 0 && !expanded;
  btn.innerHTML = expanded
    ? '<span class="ko">접기 ↑</span><span class="en">Collapse ↑</span>'
    : '<span class="ko">' + count + '개 더 보기 ↓</span><span class="en">Show ' + count + ' more ↓</span>';
  btn.setAttribute('aria-expanded', String(expanded));
}
function limitRules(expanded) {
  rules.forEach((rule, i) => { rule.hidden = i >= 2 && !expanded; });
  moreLabel(ruleBtn, rules.length - 2, expanded);
}
const ruleBtn = moreButton(document.querySelector('.axm'), btn => limitRules(btn.getAttribute('aria-expanded') !== 'true'));
limitRules(false);

const grid = document.querySelector('.iwrap');
let visible = 6;
const more = moreButton(grid, () => {
  visible = more.getAttribute('aria-expanded') === 'true' ? 6 : Infinity;
  paintCards();
});
function paintCards() {
  const query = searchBox.value.toLowerCase().trim().replace(/^#/, '');
  let count = 0;
  for (const card of cards) {
    const excluded = ['closed','stalled'].some(k => grid.classList.contains('hide-' + k) && card.classList.contains(k));
    const match = !excluded && (!query || card.querySelector('.icmain')?.pathname.toLowerCase().includes(query) || card.textContent.toLowerCase().includes(query));
    card.hidden = !match || ++count > visible;
  }
  if (count) found.textContent = Math.min(visible, count) + ' / ' + count;
  else found.innerHTML = '<span class="ko">결과 없음</span><span class="en">No matches</span>';
  moreLabel(more, count - 6, visible > 6 && count > 6);
}
searchBox.parentElement.hidden = false;
searchBox.oninput = () => { visible = 6; paintCards(); };
document.getElementById('ifilter').addEventListener('click', () => { visible = 6; paintCards(); });
paintCards();
