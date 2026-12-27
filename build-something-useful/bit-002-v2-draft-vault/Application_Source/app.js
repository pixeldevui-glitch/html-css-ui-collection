const STORAGE_KEY = 'pixeldev_draft_vault_v2';
const editor = document.getElementById('editor');
const statusEl = document.getElementById('status');
const undoBtn = document.getElementById('undo-btn');
const historyEl = document.getElementById('history');

function loadVault() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{"current":"","snapshots":[]}'); }
  catch { return { current: '', snapshots: [] }; }
}

function saveVault(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  render(data);
}

function render(data) {
  statusEl.textContent = data.snapshots.length + ' saved snapshots';
  undoBtn.disabled = data.snapshots.length === 0;
  historyEl.innerHTML = data.snapshots.slice(0, 4).map((s, i) =>
    '<li><button data-i="' + i + '">Restore (' + s.words + ' words)</button> ' + s.preview + '</li>'
  ).join('');
  historyEl.querySelectorAll('button').forEach((b) => {
    b.onclick = () => {
      const d = loadVault();
      editor.value = d.snapshots[Number(b.dataset.i)].text;
      d.current = editor.value;
      saveVault(d);
    };
  });
}

let timer = null;
editor.addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    const d = loadVault();
    d.current = editor.value;
    if (editor.value.trim()) {
      const words = editor.value.trim().split(/\s+/).length;
      d.snapshots.unshift({ text: editor.value, words, preview: editor.value.slice(0, 36), ts: Date.now() });
      d.snapshots = d.snapshots.slice(0, 10);
    }
    saveVault(d);
  }, 250);
});

document.getElementById('clear-btn').addEventListener('click', () => {
  const d = loadVault();
  if (editor.value.trim() && (!d.snapshots[0] || d.snapshots[0].text !== editor.value)) {
    const words = editor.value.trim().split(/\s+/).length;
    d.snapshots.unshift({ text: editor.value, words, preview: editor.value.slice(0, 36), ts: Date.now() });
  }
  editor.value = '';
  d.current = '';
  saveVault(d);
});

undoBtn.addEventListener('click', () => {
  const d = loadVault();
  if (!d.snapshots.length) return;
  editor.value = d.snapshots[0].text;
  d.current = editor.value;
  saveVault(d);
});

const init = loadVault();
editor.value = init.current || '';
render(init);