(() => {
 const search = document.querySelector('#search'); if(!search) return;
 const cards = Array.from(document.querySelectorAll('.card[data-category]'));
 const filters = Array.from(document.querySelectorAll('button[data-filter]'));
 let active='all';
 const apply=()=>{ const terms=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean); let count=0;
 for(const card of cards){const show=(active==='all'||active===card.dataset.category)&&terms.every(t=>card.dataset.search.includes(t));card.hidden=!show;if(show)count++;}
 document.querySelector('#result-count').textContent=count+' publication'+(count===1?'':'s');
 document.querySelector('#empty').hidden=count!==0;
 };
 filters.forEach(btn=>btn.addEventListener('click',()=>{active=btn.dataset.filter;filters.forEach(b=>{const on=b===btn;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on));});apply();}));
 search.addEventListener('input',apply);
})();
