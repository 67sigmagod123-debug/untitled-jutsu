export function mount(root, R) {
  const key = 'contacts';
  let contacts = R.storage.get(key, []);
  let editing = null;
  root.innerHTML = \`<div class="nova-app">
    <div class="eyebrow">PEOPLE</div><h1>Contacts</h1><p class="sub">A private address book stored on this device.</p>
    <div class="split"><section><div class="toolbar"><input id="contact-search" placeholder="Search people…" aria-label="Search contacts"><button class="primary" id="contact-new">＋ New contact</button><button id="contact-export">Export vCard</button></div><div id="contact-list"></div></section>
    <form id="contact-form" class="card"><div class="row"><div class="app-icon">👤</div><div><strong id="contact-form-title">New contact</strong><div class="small muted">Contact details</div></div></div><div class="separator"></div>
      <div class="form-grid"><div class="field wide"><label for="contact-name">Name</label><input id="contact-name" maxlength="90" required placeholder="Full name"></div><div class="field"><label for="contact-email">Email</label><input id="contact-email" type="email" maxlength="120" placeholder="name@example.com"></div><div class="field"><label for="contact-phone">Phone</label><input id="contact-phone" type="tel" maxlength="35" placeholder="Phone number"></div><div class="field wide"><label for="contact-company">Company</label><input id="contact-company" maxlength="90" placeholder="Organization"></div><div class="field wide"><label for="contact-notes">Notes</label><textarea id="contact-notes" rows="3" placeholder="A few details…"></textarea></div></div>
      <label class="row small" style="margin:12px 0"><input id="contact-favorite" type="checkbox" style="width:auto"> Favorite</label><div class="row"><button class="primary" type="submit">Save contact</button><button type="button" id="contact-cancel">Clear</button><button class="danger" type="button" id="contact-delete" hidden>Delete</button></div><div id="contact-status" class="statusline">Saved locally.</div></form></div></div>\`;
  const $ = s => root.querySelector(s);
  const save = () => { R.storage.set(key, contacts); $('#contact-status').textContent = \`Saved \${contacts.length} contact\${contacts.length===1?'':'s'} on this device.\`; };
  function clearForm() { editing=null; $('#contact-form').reset(); $('#contact-form-title').textContent='New contact'; $('#contact-delete').hidden=true; $('#contact-name').focus(); }
  function render() {
    const q=$('#contact-search').value.trim().toLowerCase();
    const items=contacts.filter(c=>(\`\${c.name} \${c.email||''} \${c.phone||''} \${c.company||''}\`).toLowerCase().includes(q)).sort((a,b)=>(b.favorite-a.favorite)||a.name.localeCompare(b.name));
    $('#contact-list').innerHTML=items.length?items.map(c=>\`<button class="item contact-card" data-id="\${R.escapeHtml(c.id)}" style="width:100%;text-align:left"><span class="app-icon">\${c.favorite?'★':'👤'}</span><span class="item-main"><strong>\${R.escapeHtml(c.name)}</strong><small>\${R.escapeHtml([c.email,c.phone,c.company].filter(Boolean).join(' · ')||'No additional details')}</small></span><span>›</span></button>\`).join(''):'<div class="empty">No contacts found. Add someone to your address book.</div>';
    $('#contact-list').querySelectorAll('[data-id]').forEach(b=>b.addEventListener('click',()=>load(b.dataset.id)));
  }
  function load(id) { const c=contacts.find(x=>x.id===id);if(!c)return;editing=id;$('#contact-name').value=c.name;$('#contact-email').value=c.email||'';$('#contact-phone').value=c.phone||'';$('#contact-company').value=c.company||'';$('#contact-notes').value=c.notes||'';$('#contact-favorite').checked=!!c.favorite;$('#contact-form-title').textContent='Edit contact';$('#contact-delete').hidden=false; }
  $('#contact-form').addEventListener('submit',e=>{e.preventDefault();const name=$('#contact-name').value.trim();if(!name){$('#contact-name').focus();return;}const value={id:editing||\`contact-\${Date.now()}-\${Math.random().toString(36).slice(2,7)}\`,name,email:$('#contact-email').value.trim(),phone:$('#contact-phone').value.trim(),company:$('#contact-company').value.trim(),notes:$('#contact-notes').value.trim(),favorite:$('#contact-favorite').checked,updatedAt:new Date().toISOString()};const i=contacts.findIndex(x=>x.id===value.id);if(i>=0)contacts[i]=value;else contacts.push(value);save();render();clearForm();R.notify('Contacts',\`\${name} saved.\`);});
  $('#contact-new').onclick=clearForm;$('#contact-cancel').onclick=clearForm;$('#contact-search').oninput=render;
  $('#contact-delete').onclick=()=>{if(!editing)return;const person=contacts.find(c=>c.id===editing);contacts=contacts.filter(c=>c.id!==editing);save();render();clearForm();R.notify('Contacts',\`\${person?.name||'Contact'} deleted.\`)};
  $('#contact-export').onclick=()=>{const v=contacts.map(c=>['BEGIN:VCARD','VERSION:3.0',\`FN:\${c.name}\`,c.email?\`EMAIL:\${c.email}\`:'',c.phone?\`TEL:\${c.phone}\`:'',c.company?\`ORG:\${c.company}\`:'','END:VCARD'].filter(Boolean).join('\r\n')).join('\r\n');R.download('novaOS-contacts.vcf',new Blob([v],{type:'text/vcard'}));};
  render();
  return ()=>{};
}
