// ===== PHOTOS (user adds their own, stored in this browser via IndexedDB) =====
(function () {
  const grid = document.getElementById('photosGrid');
  const empty = document.getElementById('photosEmpty');
  const input = document.getElementById('photoInput');
  let items = [];       // { id, blob }
  let urls = [];
  let nextId = 1;
  let db = null;

  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open('memories-db', 1);
      req.onupgradeneeded = () => req.result.createObjectStore('photos', { keyPath: 'id', autoIncrement: true });
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  const store = mode => db.transaction('photos', mode).objectStore('photos');
  const reqP = r => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });

  // shrink big photos so storage stays small
  function shrink(file, max = 1400) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob(b => b ? resolve(b) : reject(new Error('blob')), 'image/jpeg', 0.85);
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('img')); };
      img.src = url;
    });
  }

  function render() {
    urls.forEach(u => URL.revokeObjectURL(u));
    urls = [];
    grid.innerHTML = '';
    empty.style.display = items.length ? 'none' : 'block';
    items.forEach(it => {
      const url = URL.createObjectURL(it.blob);
      urls.push(url);
      const wrap = document.createElement('div');
      wrap.className = 'group relative mb-3 break-inside-avoid';
      const img = document.createElement('img');
      img.src = url; img.alt = 'ذكرى'; img.loading = 'lazy';
      img.className = 'w-full cursor-zoom-in rounded-2xl border border-gold/45 transition hover:scale-[1.02] hover:shadow-[0_0_24px_rgba(212,175,55,.4)]';
      img.onclick = () => openLightbox(url);
      const del = document.createElement('button');
      del.setAttribute('aria-label', 'مسح الصورة');
      del.className = 'absolute top-2 end-2 grid h-9 w-9 place-items-center rounded-full bg-ink/80 text-gold2 opacity-100 sm:opacity-0 transition group-hover:opacity-100 focus-visible:opacity-100';
      del.innerHTML = '<i class="fa-solid fa-trash-can"></i>';
      del.onclick = () => removePhoto(it.id);
      wrap.append(img, del);
      grid.appendChild(wrap);
    });
  }

  async function removePhoto(id) {
    if (!confirm('تمسح الصورة دي؟')) return;
    items = items.filter(i => i.id !== id);
    if (db) { try { await reqP(store('readwrite').delete(id)); } catch (e) {} }
    render();
  }

  async function addFiles(files) {
    for (const f of files) {
      if (!f.type.startsWith('image/')) continue;
      try {
        const blob = await shrink(f);
        let id = nextId++;
        if (db) { try { id = await reqP(store('readwrite').add({ blob })); } catch (e) {} }
        items.push({ id, blob });
        render();
      } catch (e) { /* skip unreadable file */ }
    }
  }

  function openLightbox(src) {
    const overlay = document.createElement('div');
    overlay.className = 'fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-5';
    const close = () => { overlay.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = e => { if (e.key === 'Escape') close(); };
    const btn = document.createElement('button');
    btn.setAttribute('aria-label', 'إغلاق');
    btn.className = 'absolute top-4 start-5 text-4xl text-gold2';
    btn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    btn.onclick = close;
    const big = document.createElement('img');
    big.src = src;
    big.className = 'max-h-[90vh] max-w-full rounded-2xl border-2 border-gold';
    overlay.append(btn, big);
    overlay.onclick = e => { if (e.target === overlay) close(); };
    document.addEventListener('keydown', onKey);
    document.body.appendChild(overlay);
  }

  input.addEventListener('change', () => { addFiles([...input.files]); input.value = ''; });

  (async function init() {
    try {
      db = await openDB();
      const all = await reqP(store('readonly').getAll());
      items = all.map(r => ({ id: r.id, blob: r.blob }));
    } catch (e) { db = null; }   // no storage: photos live until the page reloads
    render();
  })();
})();