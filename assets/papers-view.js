

(() => {
const papers = document.querySelector('.ab-papers');
if (!papers) return;
const groups = [...papers.querySelectorAll('.ps-group')];
const h = papers.querySelector(':scope > h2');

const view = document.createElement('div');
view.className = 'mx-view'; view.setAttribute('role', 'group'); view.setAttribute('aria-label', 'Show papers as');
['List', 'Deck'].forEach(t => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.dataset.v = t.toLowerCase(); view.append(b); });
const setView = v => { papers.classList.toggle('mx-list', v === 'list'); papers.classList.toggle('mx-deck', v === 'deck');
view.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); };
view.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setView(b.dataset.v); });
(papers.querySelector('.cv-key') || h).after(view);
setView('list');

})();
