import{readdirSync as J,readFileSync as P,writeFileSync as W,mkdirSync as H}from'node:fs';
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OU='/output'}=process.env;
const EP=-2209161600000,DM=864e5;
const E=i=>({e:i}),I=v=>v&&typeof v.e==='number';
const RX=/(\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|"((?:""|[^"])*)"|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z][A-Za-z0-9._]*)|(<=|>=|<>|[=&+*/(),%^<>-])/g;
const Y=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const Q=s=>+'000122334'['=<>&+-*/^'.indexOf(s&&s[0])];
let t,i,at;
const is=s=>t[i]?.[5]===s,ex=s=>{if(!is(s))throw 0;i++};
const ps=f=>{t=[...f.matchAll(RX)];i=0;const a=lv(0);if(i<t.length)throw 0;return a};
const lv=q=>{let a=un();while(Q(t[i]?.[5])>=q)a=['b',t[i++][5],a,lv(Q(t[i-1][5])+1)];return a};
const un=()=>{let a=is('-')||is('+')?['u',t[i++][5],un()]:pr();while(is('%'))a=['p',a],i++;return a};
const pr=()=>{const x=t[i++];if(!x)throw 0;
 if(x[1]!==undefined)return['l',+x[1]];
 if(x[2]!==undefined)return['l',x[2].replaceAll('""','"')];
 if(x[3]!==undefined){const s=x[3].replaceAll('$','').split(':'),a=Y(s[0]),b=Y(s[1]||s[0]);return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1]),s[1]?0:1]}
 if(x[4]!==undefined){const w=x[4].toUpperCase();
  if(is('(')){i++;const a=[];if(!is(')')){a.push(lv(0));while(is(',')){i++;a.push(lv(0))}}ex(')');return['f',w,a]}
  return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['m',w]}
 const g=lv(0);ex(')');return g};
const wb=txt=>txt.split('\n').filter(Boolean).map(ln=>{const[r,...c]=ln.split('\t');return[r.charCodeAt(0)-64,+r.slice(1),r,c.join('\t')]});
const N=v=>{if(typeof v!=='string')return typeof v==='number'?v:v===null?0:I(v)?v:v?1:0;const m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?m[2]?+m[1]/100:+m[1]:E(1)};
const T=v=>typeof v==='number'?v===0?'0':+v.toPrecision(15)+'':typeof v==='boolean'?v?'TRUE':'FALSE':v===null?'':v;
const B=v=>typeof v==='boolean'?v:I(v)?v:v===null?false:typeof v==='number'?v!==0:(v=v.toUpperCase())==='TRUE'||v==='FALSE'?v==='TRUE':E(1);
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const z=v=>typeof v==='number'?0:typeof v==='string'?'':false;
const O=(a,b)=>{if(a===null)a=z(b);if(b===null)b=z(a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const fi=v=>isFinite(v)?v:E(5);
const pow=(a,b)=>{if(a===0)return b===0?E(5):b<0?E(0):0;const p=Math.pow(a,b);return p!==p?E(5):fi(p)};
const e=n=>{switch(n[0]){
 case 'l':return n[1];
 case 'g':return n[5]?V(n[1],n[2]):E(1);
 case 'm':return E(3);
 case 'u':{const v=e(n[2]);if(n[1]==='+')return v;const w=N(v);return I(w)?w:-w||0}
 case 'p':{const v=N(e(n[1]));return I(v)?v:v/100}
 case 'f':return(FN[n[1]]||(()=>E(3)))(n[2]);
 case 'b':{let o=n[1],a=e(n[2]),b=e(n[3]);if(o==='&')return I(a=T(a))?a:I(b=T(b))?b:a+b;if('<=>'.includes(o[0])){if(I(a))return a;if(I(b))return b;const r=O(a,b);return{'=':r===0,'<>':r!==0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}a=N(a);if(I(a))return a;b=N(b);if(I(b))return b;return{'+':fi(a+b),'-':fi(a-b),'*':fi(a*b),'/':b===0?E(0):fi(a/b),'^':pow(a,b)}[o]}}};
const K=(a,l,h)=>a.length>=l&&a.length<=h;
const Z=a=>{const v=N(e(a));return I(v)?v:Math.trunc(v)};
const ag=(a,g)=>{const x=S(a);if(I(x))return x;return g(x)};
const R=n=>n[0]==='g'?n:null;
const C=g=>{const o=[];for(let r=g[2];r<=g[4];r++)for(let c=g[1];c<=g[3];c++)o.push(V(c,r));return o};
const S=(a,s)=>{const o=[];for(const x of a){const r=R(x);if(r){for(const v of C(r)){if(typeof v==='number')o.push(v);else if(I(v)&&!s)return v}}else{const v=e(x),w=v===null?0:N(v);if(v===null&&s)continue;if(I(w)){if(s)continue;return w}o.push(w)}}return o};
const L=(v,x,m)=>{const w=rk(v);let f=-1;for(let k=0;k<x.length;k++){const y=x[k];if(y===null||I(y)||rk(y)!==w)continue;const o=O(y,v);if(m===0){if(o===0)return k}else if(o*m<=0)f=k;else break}return f};
const sd=(a,l)=>{if(!K(a,1,2))return E(1);const t=T(e(a[0]));if(I(t))return t;const n=a.length===2?Z(a[1]):1;if(I(n))return n;if(n<0)return E(1);return l?t.slice(0,n):n===0?'':t.slice(-n)};
const q=(a,k)=>{if(!K(a,1,1))return E(1);let n=N(e(a[0]));if(I(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E(5);return+new Date(EP+n*DM).toISOString().slice(0,10).split('-')[k]};
const V=(c,r)=>{const x=at[r*32+c];return!x?null:x.v??(x.v=e(x.f)??0)};
const refs=c=>{const o=[],w=n=>{if(n[0]==='g'){for(let r=n[2];r<=n[4];r++)for(let j=n[1],y;j<=n[3];j++)if((y=at[r*32+j])&&y.f)o.push(y);return}for(const k of n)if(Array.isArray(k))w(k)};w(c.f);return o};
const fm=v=>I(v)?['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'][v.e]:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):''+(v||0);
const FN={
 SUM:a=>ag(a,x=>fi(x.reduce((s,v)=>s+v,0))),
 AVERAGE:a=>ag(a,x=>x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):E(0)),
 MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
 MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
 COUNT:a=>S(a,1).length,
 IF:a=>{if(!K(a,2,3))return E(1);const c=B(e(a[0]));if(I(c))return c;return c?e(a[1]):a.length===3?e(a[2]):false},
 VLOOKUP:a=>{if(!K(a,3,4))return E(1);const v=e(a[0]);if(I(v))return v;if(v===null)return E(4);
  const r=R(a[1]);if(!r)return E(1);const col=Z(a[2]);if(I(col))return col;
  const ap=a.length===4?B(e(a[3])):true;if(I(ap))return ap;
  if(col<1||col>r[3]-r[1]+1)return E(col<1?1:2);
  const k=L(v,C(['g',r[1],r[2],r[1],r[4],0]),+ap);return k<0?E(4):V(r[1]+col-1,r[2]+k)},
 INDEX:a=>{if(!K(a,2,3))return E(1);const r=R(a[0]);if(!r)return E(1);let row=Z(a[1]);if(I(row))return row;let col=1;
  if(a.length===3){col=Z(a[2]);if(I(col))return col}else if(r[2]===r[4]&&r[3]>r[1]){col=row;row=1}
  if(row<1||col<1)return E(1);if(row>r[4]-r[2]+1||col>r[3]-r[1]+1)return E(2);return V(r[1]+col-1,r[2]+row-1)},
 MATCH:a=>{if(!K(a,2,3))return E(1);const v=e(a[0]);if(I(v))return v;if(v===null)return E(4);
  const r=R(a[1]);if(!r)return E(1);let t=1;
  if(a.length===3){t=Z(a[2]);if(I(t))return t;t=Math.sign(t)}
  if(r[2]!==r[4]&&r[3]!==r[1])return E(4);const k=L(v,C(r),t);return k<0?E(4):k+1},
 CONCAT:a=>{let s='';for(const x of a){const r=R(x);for(const v of r?C(r):[e(x)]){const t=T(v);if(I(t))return t;s+=t}}return s},
 LEFT:a=>sd(a,1),
 RIGHT:a=>sd(a,0),
 LEN:a=>{if(!K(a,1,1))return E(1);const t=T(e(a[0]));return I(t)?t:t.length},
 DATE:a=>{if(!K(a,3,3))return E(1);const p=[];for(const x of a){const v=Z(x);if(I(v))return v;p.push(v)}
  const y=p[0];if(y<1900||y>9999)return E(5);const mo=y*12+p[1]-1,yy=Math.floor(mo/12),d=new Date(0);d.setUTCFullYear(yy,mo-yy*12,1);const t=+d,s=(t-EP)/DM+p[2]-1;if(t!==t)return E(5);return s<61||s>2958465?E(5):s},
 YEAR:a=>q(a,0),
 MONTH:a=>q(a,1),
 DAY:a=>q(a,2)};
const sh=txt=>{const cl=wb(txt);at=[];const fs=[];
 for(const[a,b,d,g]of cl){const x={c:a,r:b,ref:d};if(g[0]==='='){x.f=ps(g.slice(1));fs.push(x)}else x.v=g[0]==="'"?g.slice(1):g==='TRUE'?true:g==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(g)?+g:g;at[b*32+a]=x}
 const ci=new Set();
 for(const f of fs){const sn=new Set([f]),q=[f];let bad=false;
  while(q.length){const x=q.pop();for(const y of refs(x)){if(y===f){bad=true;q.length=0;break}if(!sn.has(y))sn.add(y),q.push(y);}}
  if(bad)ci.add(f)}
 for(const f of ci)f.v=E(6);
 return fs.map(x=>x.ref+'\t'+fm(V(x.c,x.r))).join('\n')+'\n'};
for(const id of J(IN)){H(OU+'/'+id,{recursive:true});W(OU+'/'+id+'/values.txt',sh(P(IN+'/'+id+'/workbook.txt')+''))}
