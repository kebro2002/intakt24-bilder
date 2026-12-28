
window.tfAtk=function(root,cfg){
const q=s=>root.querySelector(s),qa=s=>[...root.querySelectorAll(s)];const log=[];
const A=new Set(cfg.A),B=new Set(cfg.B),C=new Set(cfg.C);
const D=[['a','Mit grüner Lampe','eckige rote Reset-Taste, grüne Lampe',cfg.svg.pa+cfg.svg.lf],
 ['b','Ohne grüne Lampe','runder roter Knopf, biegsame Ölleitung',cfg.svg.pb+cfg.svg.lf],
 ['c','Ohne Lampe, mit Metallrohr','runder roter Knopf, festes Rohr zum Brenner',cfg.svg.pb+cfg.svg.lc]];
let css='.tf-r{position:absolute;opacity:0;pointer-events:none}.tf-pick{display:flex;gap:8px;margin:8px 0 6px;max-width:900px}.tf-pick label{flex:1 1 0;min-width:0;max-width:300px;cursor:pointer;text-align:center;border:2px solid #ccc;border-radius:6px;padding:6px 4px 8px;background:#fff;line-height:1.25;font-size:.85rem}.tf-pick label:hover{border-color:#005b99}.tf-pick strong{display:block;font-size:.95rem;color:#00457c;margin-top:4px}.tf-pick .tf-ok{display:none;color:#fff;background:#005b99;border-radius:3px;padding:0 6px;margin-top:4px;font-weight:700}.tf-go{display:none}';
for(const [k] of D)css+=`#tf-d-${k}:checked~.tf-pick label[for=tf-d-${k}]{border-color:#005b99;box-shadow:0 0 0 2px #005b99;background:#f2f7fb}#tf-d-${k}:checked~.tf-pick label[for=tf-d-${k}] .tf-ok{display:inline-block}#tf-d-${k}:checked~table tr.tf-v:not(.d-${k}){display:none}#tf-d-${k}:checked~table .tf-only{display:none}#tf-d-${k}:checked~.tf-go{display:block}`;
const old=q('.tf-ausf');if(!old)return {err:'no tf-ausf'};
let h='<style>'+css+'</style><h2 style="font-size:1.25rem;margin:20px 0 4px">Welche Ausführung haben Sie?</h2><p style="margin:0 0 4px">Tippen Sie auf das Bild, das zu Ihrem Gerät passt. Die Liste unten zeigt dann nur Ihre Teile.</p>';
h+='<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:8px 0 10px;max-width:900px"><img src="'+cfg.wo+'" alt="REMKO ATK 25: Schalterleiste an der Seite über dem Tank, blau markiert" width="900" height="678" loading="lazy" style="flex:1 1 280px;max-width:420px;width:100%;height:auto;border:1px solid #ddd;border-radius:6px"><p style="flex:1 1 260px;margin:0"><strong>Wo sehe ich das?</strong> Die Schalterleiste sitzt an der Seite des Geräts über dem Tank (blau markiert). Dort sehen Sie, ob es eine grüne Lampe gibt und wie der rote Knopf aussieht.<br><br>Die Ölleitung von der Ölpumpe zum Brenner liegt im Gerät. Haben Sie einen runden roten Knopf und können die Leitung nicht sehen, schicken Sie uns einfach ein Foto vom Typenschild.</p></div>';
h+=D.map(([k,t])=>`<input type="radio" name="tf-dev" id="tf-d-${k}" class="tf-r" aria-label="${t}">`).join('');
h+='<div class="tf-pick">'+D.map(([k,t,s,svg])=>`<label for="tf-d-${k}">${svg}<strong>${t}</strong><span style="color:#555">${s}</span><br><span class="tf-ok">✓ gewählt</span></label>`).join('')+'</div>';
h+='<p class="tf-go" style="margin:6px 0 0"><a href="#tf-liste" style="color:#005b99;font-weight:700;text-decoration:underline">Weiter zu Ihren Teilen ↓</a></p><p style="margin:6px 0 20px;font-size:.9rem;color:#555">Unsicher? Schicken Sie uns ein Foto vom Typenschild per E-Mail (Adresse unter der Liste).</p>';
const T=document.createElement('template');T.innerHTML=h;old.replaceWith(T.content);
const tbl=q('table.tf-list');const h2=[...root.querySelectorAll('h2')].find(e=>e.textContent.startsWith('Ersatzteilliste'));if(h2&&!root.querySelector('#tf-liste'))h2.id='tf-liste';
const lab={a:'bei grüner Lampe',b:'ohne Lampe, biegsame Leitung',c:'bei Metallrohr',ab:'bei biegsamer Ölleitung',bc:'ohne grüne Lampe',ac:'nicht bei Ausführung 2'};
let n=0;for(const tr of tbl.querySelectorAll('tr')){const m=tr.textContent.match(/Art\.-Nr\. (\d{7})/);if(!m)continue;const a=m[1];const k=(A.has(a)?'a':'')+(B.has(a)?'b':'')+(C.has(a)?'c':'');
 const sp=tr.querySelector('.tf-only');
 if(k==='abc'||k===''){if(sp){log.push('tag weg/unklar '+a+' '+k+' '+sp.textContent);if(k==='abc')sp.remove()}continue}
 tr.classList.add('tf-v',...k.split('').map(x=>'d-'+x));
 if(sp)sp.textContent=lab[k];else{const s=document.createElement('span');s.className='tf-only';s.textContent=lab[k];const an=tr.cells[1].querySelector('a');if(an)an.after(' ',s);else tr.cells[1].prepend(s,' ');}
 n++;}
for(const p of qa('p'))if(p.textContent.includes('Die Zeichnung zeigt die neuere Ausführung'))p.innerHTML=p.innerHTML.replace('Die Zeichnung zeigt die neuere Ausführung.','Die Zeichnung zeigt die Ausführung mit grüner Lampe.');
const qs=qa('h3');const fx=(qt,nq,na)=>{const e=qs.find(x=>x.textContent.startsWith(qt));if(!e){log.push('faq fehlt '+qt);return}if(nq)e.textContent=nq;if(na)e.nextElementSibling.innerHTML=na};
fx('Welche Öldüse',null,'Die Original-Öldüse hat die REMKO Artikelnummer 1103744 (Danfoss 0,50 / 80° H). Sie passt in alle Ausführungen.');
fx('Mein ATK 25 hat keine','Mein ATK 25 hat keine grüne Lampe. Welche Teile brauche ich?','Tippen Sie oben auf das passende Bild. Ohne grüne Lampe gibt es zwei Ausführungen: mit biegsamer Ölleitung oder mit festem Metallrohr von der Ölpumpe zum Brenner. Die Liste zeigt dann nur Ihre Teile. Im Zweifel schicken Sie uns ein Foto vom Typenschild.');
const ld=qa('script[type="application/ld+json"]').find(s=>s.textContent.includes('FAQPage'));if(ld){const j=JSON.parse(ld.textContent);const hs=qa('h3');j.mainEntity=hs.filter(x=>x.nextElementSibling&&x.nextElementSibling.tagName==='P').map(x=>({'@type':'Question',name:x.textContent,acceptedAnswer:{'@type':'Answer',text:x.nextElementSibling.textContent}}));ld.textContent=JSON.stringify(j)}
return {rows:n,log};};
