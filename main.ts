import*as f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[V,D,R,N,A,U,C]='VALUE!|DIV/0!|REF!|NAME?|N/A|NUM!|CIRC!'.split('|').map(c=>({e:'#'+c}));
const e=v=>v&&typeof v==='object'&&v.e;
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){
 const t=[];let m,i=0,S=[];
 T.lastIndex=0;
 while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);
 const o=v=>t[i]&&t[i][5]===v;
 const b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a;};
 const p=()=>{const u=t[i++];if(u[1])return['l',+u[1]];if(u[2])return['l',u[2].slice(1,-1).replaceAll('""','"')];if(u[3]){const[a,c=a]=u[3].replaceAll('$','').split(':').map(at),z=['g',{c1:Math.min(a[0],c[0]),r1:Math.min(a[1],c[1]),c2:Math.max(a[0],c[0]),r2:Math.max(a[1],c[1])},a===c];S.push(z);return z;}if(u[4]){const w=u[4].toUpperCase(),g=[];if(!o('('))return w==='TRUE'?['l',!0]:w==='FALSE'?['l',!1]:['m',w];for(i++;!o(')');o(',')&&i++)g.push(y());i++;return['f',w,g];}const z=y();i++;return z;};
 const n=()=>o('-')||o('+')?(t[i++][5]==='-'?['b','-',['l',0],n()]:n()):p();
 const q=()=>{let a=n();for(;o('%');i++)a=['b','/',a,['l',100]];return a;};
 const y=b(b(b(b(b(q,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
 return[y(),S];
}
function w(x){
 const m=[],f=[];
 for(const l of x.split('\n')){if(!l)continue;const[p,s]=l.split('\t'),[c,r]=at(p),a={c,r,k:p};if(s[0]==='='){a.a=P(s.slice(1));f.push(a);}else a.v=s[0]==="'"?s.slice(1):s==='TRUE'?!0:s==='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;m[r*32+c]=a;}
 for(const a of f){const s=new Set();for(const z of a.a[1]){if(z[2]){const g=m[z[1].r1*32+z[1].c1];if(g&&g.a!==undefined)s.add(g);}else for(const g of f)if(g.c>=z[1].c1&&g.c<=z[1].c2&&g.r>=z[1].r1&&g.r<=z[1].r2)s.add(g);}a.d=[...s];}
 for(const a of f){const s=new Set(),q=[...a.d];while(q.length){const y=q.pop();if(y===a){a.v=C;break;}if(s.has(y))continue;s.add(y);for(const z of y.d)q.push(z);}}
 const tn=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(e(v))return v;if(typeof v==='boolean')return+v;const q=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return q?q[2]?+q[1]/100:+q[1]:V;};
 const tt=v=>{if(typeof v==='string')return v;if(v===null)return'';if(e(v))return v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return v.toPrecision(15)*1+'';};
 const tb=v=>{if(typeof v==='boolean')return v;if(e(v))return v;if(v===null)return!1;if(typeof v==='number')return!!v;return/^true$/i.test(v)?!0:/^false$/i.test(v)?!1:V;};
 const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
 const od=(a,b)=>{if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':!1;if(b===null)b=typeof a==='number'?0:typeof a==='string'?'':!1;const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const s=a.toLowerCase(),t=b.toLowerCase();return s<t?-1:s>t?1:0;}return a<b?-1:a>b?1:0;};
 const fi=v=>isFinite(v)?v:U;
 const W=a=>{const x=tn(ev(a));return e(x)?x:Math.trunc(x);};
 const K=(a,l,h)=>a.length<l||a.length>h;
 const rc=n=>n[0]==='g'?n[1]:null;
 const g=(c,r)=>{const x=m[r*32+c];return!x?null:!x.a?x.v:'v'in x?x.v:x.v=ev(x.a[0])??0;};
 const al=(q,o)=>{const x=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=(o?q.c1:q.c2);c++)x.push(g(c,r));return x;};
 const ns=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of al(q)){if(e(v))return v;typeof v==='number'&&o.push(v);}}else{const v=tn(ev(n));if(e(v))return v;o.push(v);}}return o;};
 const ag=(a,f)=>{const x=ns(a);return e(x)?x:f(x);};
 const sm=x=>x.reduce((s,y)=>s+y,0);
 const lk=(v,l,t)=>{const r=rk(v);let j=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e(x)||rk(x)!==r)continue;const o=od(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)j=k;else break;}return j;};
 const sd=(a,l)=>{if(K(a,1,2))return V;const t=tt(ev(a[0]));if(e(t))return t;const n=a[1]?W(a[1]):1;if(e(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n);};
 const pt=(a,k)=>{if(K(a,1,1))return V;let n=tn(ev(a[0]));if(e(n))return n;n|=0;if(n<61||n>2958465)return U;const z=new Date((n-25569)*864e5);return[z.getUTCFullYear(),z.getUTCMonth()+1,z.getUTCDate()][k];};
 const H={
  SUM:a=>ag(a,x=>fi(sm(x))),
  AVERAGE:a=>ag(a,x=>x.length?fi(sm(x)/x.length):D),
  MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
  MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
  COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of al(q))n+=typeof v==='number';}else{const v=ev(x);n+=!e(tn(v))&&v!==null;}}return n;},
  IF:a=>{if(K(a,2,3))return V;const c=tb(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):!1;},
  VLOOKUP:a=>{if(K(a,3,4))return V;const v=ev(a[0]);if(e(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;const c=W(a[2]);if(e(c))return c;const p=a[3]?tb(ev(a[3])):!0;if(e(p))return p;if(c<1)return V;if(c>q.c2-q.c1+1)return R;const k=lk(v,al(q,1),p?1:0);return k<0?A:g(q.c1+c-1,q.r1+k);},
  INDEX:a=>{if(K(a,2,3))return V;const q=rc(a[0]);if(!q)return V;let r=W(a[1]);if(e(r))return r;let c=a[2]?W(a[2]):1;if(e(c))return c;if(!a[2]&&q.r1===q.r2&&q.c2>q.c1){c=r;r=1;}if(r<1||c<1)return V;if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return R;return g(q.c1+c-1,q.r1+r-1);},
  MATCH:a=>{if(K(a,2,3))return V;const v=ev(a[0]);if(e(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;let t=a[2]?W(a[2]):1;if(e(t))return t;t=Math.sign(t);if(q.r1!==q.r2&&q.c1!==q.c2)return A;const k=lk(v,al(q),t);return k<0?A:k+1;},
  CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?al(q):[ev(n)]){const t=tt(v);if(e(t))return t;s+=t;}}return s;},
  LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
  LEN:a=>{if(K(a,1,1))return V;const t=tt(ev(a[0]));return e(t)?t:t.length;},
  DATE:a=>{if(K(a,3,3))return V;const p=a.map(W);const x=p.find(e);if(x)return x;const[y,mo,da]=p;if(y<1900||y>9999)return U;const s=Date.UTC(y,mo-1,da)/864e5+25569;return s<61||s>2958465?U:s;},
  YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2),
 };
 function bn(o,a,b){if(o==='&'){if(e(a))return a;if(e(b))return b;return tt(a)+tt(b);}if('+-*/^'.includes(o)){const x=tn(a);if(e(x))return x;const y=tn(b);if(e(y))return y;if(o==='+')return fi(x+y);if(o==='-')return fi(x-y);if(o==='*')return fi(x*y);if(o==='/')return y===0?D:fi(x/y);if(!x&&!y)return U;if(!x&&y<0)return D;const p=x**y;return p!==p?U:fi(p);}if(e(a))return a;if(e(b))return b;const q=od(a,b);return{'=':q===0,'<>':q!==0,'<':q<0,'>':q>0,'<=':q<=0,'>=':q>=0}[o];}
 function ev(n){const[k,a,b,c]=n;if(k==='l')return a;if(k==='g')return b?g(a.c1,a.r1):V;if(k==='m')return N;if(k==='f')return Object.hasOwn(H,a)?H[a](b):N;return bn(a,ev(b),ev(c));}
 const fm=v=>e(v)?v.e:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):v+'';
 return f.map(a=>a.k+'\t'+fm(g(a.c,a.r))+'\n').join('');
}
for(const id of f.readdirSync(I).sort()){f.mkdirSync(O+'/'+id,{recursive:!0});f.writeFileSync(O+'/'+id+'/values.txt',w(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
