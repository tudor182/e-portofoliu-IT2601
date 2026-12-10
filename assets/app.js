const t=document.querySelector('#theme');try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'dark'}catch{}t.onclick=()=>{let v=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=v;try{localStorage.setItem('theme',v)}catch{}};document.querySelectorAll('[data-photo]').forEach(x=>x.onclick=()=>{let d=document.querySelector('dialog');d.querySelector('img').src=x.src;d.showModal()});document.querySelectorAll('[data-config]').forEach(placeholder => {
  const key = placeholder.dataset.config;
  const isForm = key === 'googleFormsUrl';
  const configured = window.PORTOFOLIU?.[key];
  if (!configured) return;
  let url;
  try { url = new URL(configured); } catch { return; }
  if (url.origin !== 'https://docs.google.com' ||
      !(isForm ? /^\/forms\/d\/e\// : /^\/spreadsheets\/d\/e\//).test(url.pathname)) return;
  const block = document.createElement('section');
  block.className = 'google-embed ' + (isForm ? 'google-embed--form' : 'google-embed--sheet');
  const actions = document.createElement('p');
  const link = document.createElement('a');
  link.href = isForm ? (window.PORTOFOLIU.googleFormsPublicUrl || url.href) : url.href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = isForm ? 'Deschide formularul într-o filă nouă ↗' : 'Deschide orarul Google Sheets într-o filă nouă ↗';
  actions.append(link);
  const frame = document.createElement('iframe');
  frame.src = url.href;
  frame.title = isForm ? 'Formular de contact Google Forms' : 'Orarul cursurilor în Google Sheets';
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  block.append(actions, frame);
  placeholder.replaceWith(block);
});
