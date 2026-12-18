// Test di regressione senza browser: esegue tutte le mappe e tutti i cantieri per circa 50 s simulati.
// Uso: node test/smoke.js [numero di spavaldi]   (es. node test/smoke.js 7)
// Per ogni scenario stampa: attesa massima di un veicolo (maxStop, blocchi se > 60 s), sovrapposizioni (ov),
// veicoli nel cantiere in autostrada (closureIn, deve essere 0) e millisecondi per fotogramma.
const fs=require('fs');
let js=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').match(/<script>\n(\{[\s\S]*?\n\})\n<\/script>/)[1];
js=js.replace(/\n\}$/,'\nglobal.__S=S;global.__W=()=>W;global.__crash=forceCrash;\n}');
const noop=()=>{};
const grad={addColorStop:noop};
const ctxP=new Proxy({},{get:(t,k)=>k in t?t[k]:(k==='measureText'?()=>({width:40}):k==='createPattern'?()=>({setTransform:noop}):k==='createRadialGradient'?()=>grad:noop),set:(t,k,v)=>{t[k]=v;return true}});
const els={};
function el(id){return els[id]||(els[id]={id,value:'',checked:false,style:{},textContent:'',innerHTML:'',classList:{add:noop,remove:noop},addEventListener:(ev,f)=>{(els[id].h=els[id].h||{})[ev]=f},getContext:()=>ctxP,getBoundingClientRect:()=>({left:0,top:0}),setPointerCapture:noop,clientWidth:1100,clientHeight:650,width:0,height:0})}
const radios=['autostrada','rotonda','incrocio','pl'].map(v=>Object.assign(el('m-'+v),{value:v,checked:v==='autostrada',name:'map'}));
global.document={getElementById:el,querySelectorAll:s=>s.includes('map')?radios:[],createElement:()=>el('tmp'+Math.random())};
global.window={devicePixelRatio:2};global.DOMMatrix=class{scale(){return this}};
global.ResizeObserver=class{constructor(f){this.f=f}observe(){this.f()}};
let rafs=[];global.requestAnimationFrame=f=>rafs.push(f);global.performance={now:()=>0};
Object.assign(el('stage'),{clientWidth:1100,clientHeight:650});
eval(js);
let NOW=0;const SPAV=+(process.argv[2]||1);
els.spav.value=String(SPAV);els.spav.h.change({target:els.spav});
for(const m of ['autostrada','rotonda','incrocio','pl']){
  const r=el('m-'+m);radios.forEach(x=>x.checked=x===r);if(m!=='autostrada')r.h.change();
  for(const c of [...els.cant.innerHTML.matchAll(/value="([^"]+)"/g)].map(x=>x[1])){
    els.cant.value=c;els.cant.h.change({target:els.cant});
    const st=new Map();let maxStop=0,ov=0,maxN=0,crashes=0,t0=Date.now(),inc=0,police=0,resp=0,closureIn=0;
    for(let k=0;k<3000;k++){
      if(k%600==300){__crash();crashes++}
      rafs.shift()(NOW+=1000/60);const W=__W();maxN=Math.max(maxN,W.veh.length);
      for(const v of W.veh){if(v.wreck||v.over||v.onScene||v.yieldT>0)continue;if(v.v<.2){st.set(v,(st.get(v)||0)+1/60);maxStop=Math.max(maxStop,st.get(v))}else st.set(v,0)}
      inc=Math.max(inc,W.incidents.length);police=Math.max(police,W.veh.filter(v=>v.kind==='police').length);resp=Math.max(resp,W.veh.filter(v=>v.kind==='fire'||v.kind==='ambulance').length);
      if(W.type==='hw'&&W.cant>=0)for(const v of W.veh)if(!v.wreck&&v.cw==='E'&&v.p>W.cz.t0&&v.p<W.cz.b&&Math.abs(v.y-laneYdbg(W.cant))<1.6)closureIn++;
      if(k%15==0)for(let i=0;i<W.veh.length;i++)for(let j=i+1;j<W.veh.length;j++){const a=W.veh[i],b=W.veh[j];if(a.wreck||b.wreck||a.pull>.5||b.pull>.5)continue;if(Math.hypot(a.x-b.x,a.y-b.y)<1.6)ov++}
    }
    console.log(m,c,'maxStop',maxStop.toFixed(0)+'s','ov',ov,'maxVeh',maxN,'incid',inc,'police',police,'resp',resp,'closureIn',closureIn,'ms/frame',((Date.now()-t0)/3000).toFixed(2));
  }
}
function laneYdbg(lat){return 1.5+(2-lat)*3.75+1.875}
console.log(els.log.innerHTML.replace(/<[^>]+>/g,' | ').slice(0,900));
