function umbau(a,M){
  if(a.includes('tf-hs-scroll')||a.includes('tf-th"'))return{err:'schon umgebaut'};
  let n=0,w=0,miss=0;
  let b=a.replace(/<div class="tf-hs-wrap[^>]*>[\s\S]*?<\/div>/g,d=>{w++;
    const s=[...d.matchAll(/<a class="tf-hs"[^>]*?style="([^"]*)"/g)].map(m=>+((m[1].match(/width:([\d.]+)%/)||[0,5])[1]));
    const px=Math.min(1000,Math.ceil(2600/Math.min(...s)/10)*10);
    return '<p class="tf-hs-tip">← Zeichnung seitlich wischen →</p><div class="tf-hs-scroll" role="region" aria-label="Ersatzteilzeichnung, seitlich verschiebbar" tabindex="0" style="--tf-b:'+px+'px">'+d+'</div>'});
  b=b.replace(/<table class="tf-list"[\s\S]*?<\/table>/g,t=>{let k=0;
    t=t.replace(/<a href="(\/[^"]+)">/g,(m,h)=>{const u=M[h];if(!u){miss++;return m}k++;return m+'<img class="tf-th" src="'+u+'" alt="" width="48" height="48" loading="lazy">'});
    if(!k)return t;n+=k;
    return t.replace('class="tf-list"','class="tf-list tf-bild"').replace(/(<span style="color:#555">[^<]*<\/span>(?:<span class="tf-only">[^<]*<\/span>)?)( \(auf Anfrage\))/g,'$2$1').replace(/(<span style="color:#555">)· /g,'$1')});
  const css='.tf-bild td:last-child{position:relative;height:60px;padding-left:66px!important;vertical-align:middle}.tf-bild .tf-th{position:absolute;left:8px;top:50%;margin-top:-24px;width:48px;height:48px;object-fit:contain;background:#fff;border:1px solid #ddd;border-radius:4px}.tf-bild td:last-child>span:not(.tf-only){display:block}.tf-bild .tf-only{margin-left:0}.tf-hs-tip{display:none}@media(max-width:767px){.tf-bild td:first-child{width:4.2rem;padding-left:0!important;padding-right:4px!important;white-space:normal!important;overflow-wrap:break-word}.tf-bild td:last-child{hyphens:auto}.tf-hs-tip{display:block;margin:0 0 6px;text-align:center;font-weight:600;color:#00457c}.tf-hs-scroll{overflow-x:auto;border:1px solid #ddd;margin-bottom:16px}.tf-hs-scroll .tf-hs-wrap{width:var(--tf-b);max-width:none!important;margin:0}}';
  const i=b.indexOf('</style>');b=b.slice(0,i)+css+b.slice(i);
  return{html:b,n,w,miss}}
if(typeof module!=='undefined')module.exports=umbau;
