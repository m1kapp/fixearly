const guide = document.querySelector('#agent-guide');
guide.querySelector('button').onclick = async () => {
  const text = guide.querySelector(document.documentElement.lang === 'en' ? 'p.en' : 'p.ko');
  const status = guide.querySelector('output');
  try {
    await navigator.clipboard.writeText(text.textContent);
    status.textContent = t('복사됨','Copied');
  } catch {
    const range = document.createRange();
    range.selectNodeContents(text);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    status.textContent = t('선택된 지침을 복사하세요','Copy the selected instructions');
  }
};
