const form = document.getElementById('productForm');
const msg = document.getElementById('msg');
const resetBtn = document.getElementById('resetBtn');
const preview = document.getElementById('preview');

function toObject(formData){
  const o = {};
  for (const [k,v] of formData.entries()){
    if (o[k]){
      if (!Array.isArray(o[k])) o[k] = [o[k]];
      o[k].push(v);
    } else {
      o[k] = v;
    }
  }
  return o;
}

function loadProducts(){
  try{
    return JSON.parse(localStorage.getItem('procura_products')||'[]');
  }catch(e){ return []; }
}

function saveProducts(list){
  localStorage.setItem('procura_products', JSON.stringify(list));
}

function renderPreview(){
  const list = loadProducts();
  if (!list.length){
    preview.innerHTML = '<div class="muted">No products saved yet.</div>';
    return;
  }
  preview.innerHTML = list.map(p => `
    <article class="card preview-card">
      <h3>${p.name || '(Unnamed product)'}</h3>
      <div class="preview-meta">
        ${p.category ? `<span>${p.category}</span> • ` : ''}
        ${p.type ? `<span>${p.type}</span> • ` : ''}
        ${p.unit && p.price ? `<strong>${p.price}</strong> per ${p.unit}` : ''}
      </div>
      <p>${p.desc || ''}</p>
      <div class="preview-meta">
        ${p.available_qty ? `Available: ${p.available_qty}` : ''}
        ${p.lead_time ? ` | Lead time: ${p.lead_time}d` : ''}
        ${p.moq ? ` | MOQ: ${p.moq}` : ''}
      </div>
    </article>
  `).join('');
}

form?.addEventListener('submit', (e)=>{
  e.preventDefault();
  const data = toObject(new FormData(form));

  if (data.supply_start && data.supply_end && data.supply_end < data.supply_start){
    msg.textContent = 'Supply window end must be after start.';
    return;
  }

  const list = loadProducts();
  list.push(data);
  saveProducts(list);
  form.reset();
  msg.textContent = 'Saved locally! (You can later connect to a backend API.)';
  setTimeout(()=> msg.textContent = '', 4000);
  renderPreview();
});

resetBtn?.addEventListener('click', ()=>{
  form.reset();
});

renderPreview();
