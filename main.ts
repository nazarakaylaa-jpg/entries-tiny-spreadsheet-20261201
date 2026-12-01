import f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,Z=-2209161600000;
const[e0,e1,e2,e3,e4,e5,e6]=['#VALUE!','#N/A','#REF!','#NUM!','#NAME?','#DIV/0!','#CIRC!'].map(e=>({e}));
const K=v=>typeof v?.e=='string',N=x=>isFinite(x)?x:e3,J=v=>{throw v};
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z][A-Za-z0-9]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const C=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function q(s){let o=[],m;for(let a=0;;){T.lastIndex=a;m=T.exec(s);if(!m)break;a=T.lastIndex;o.push(m)}return o}
const L=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];
function P(s){let t=q(s),i=0,R=[];
const is=v=>t[i]&&t[i][5]==v;
const p=()=>{let x=t[i++];if(!x)throw 0;
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){let s=x[3].replaceAll('$','').split(':'),A=C(s[0]),B=C(s[1]||s[0]);let n=['g',Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])];R.push(n);return n}
if(x[4]){let w=x[4].toUpperCase();if(is('(')){i++;let a=[];while(!is(')')){a.push(e(0));if(is(','))i++;else break}if(!is(')'))throw 0;i++;return['f',w,a]}return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['n',w]}
if(x[5]=='('){let a=e(0);if(!is(')'))throw 0;i++;return a}throw 0};
const u=()=>{if(is('-')||is('+')){let o=t[i++][5];return['u',o,u()]}let a=p();while(is('%')){i++;a=['p',a]}return a};
const e=l=>{let a=l==5?u():e(l+1);if(l<5)while(L[l].includes(t[i]&&t[i][5])){let o=t[i++][5];a=['b',o,a,e(l+1)]}return a};
let r=e(0);if(t[i])throw 0;return[r,R]}
const cv=t=>t[0]=="'"?t.slice(1):t=='TRUE'?true:t=='FALSE'?false:isNaN(+t)?t:+t;
const Y=(n,k)=>+new Date(Z+n*864e5).toISOString().slice([0,5,8][k],[4,7,10][k]);
function S(text){let M=new Map();
for(let l of text.split('\n')){if(!l)continue;let j=l.indexOf('\t'),x={g:l.slice(0,j),c:l.charCodeAt(0)-64,r:+l.slice(1,j),t:l.slice(j+1)},f=x.t[0]=='=',z=f?P(x.t.slice(1)):0;x.f=f;x.a=z&&z[0];x.j=z&&z[1];x.v=f?null:cv(x.t);M.set(x.r*32+x.c,x)}
let F=[...M.values()].filter(x=>x.f);
for(let x of F){let s=new Set();for(let n of x.j)for(let g of F)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])s.add(g);x.d=[...s]}
for(let x of F){let s=new Set(),h=[...x.d];while(h.length){let y=h.pop();if(y==x){x.q=1;break}if(!s.has(y)){s.add(y);h.push(...y.d)}}}
const V=(c,r)=>{let x=M.get(r*32+c);if(!x||!x.f)return x?x.v:null;if(x.q)return e6;if(x.v==null){try{let w=ev(x.a);x.v=w??0}catch(e){x.v=e}}return x.v};
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n2=v=>K(v)?J(v):typeof v=='number'?v:v==null?0:typeof v=='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:J(e0))(NT.exec(v));
const t2=v=>K(v)?J(v):typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const b2=v=>K(v)?J(v):typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!=0:(u=>u=='TRUE'?true:u=='FALSE'?false:J(e0))(v.toUpperCase());
const rk=v=>v===+v?0:typeof v=='string'?1:2;
const od=(a,b)=>{if(K(a))throw a;if(K(b))throw b;a=a??[0,'',false][rk(b)];b=b??[0,'',false][rk(a)];let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const st=(a,b)=>a!=null&&b!=null&&!K(a)&&!K(b)&&rk(a)==rk(b);
const rc=n=>n[0]=='g'?n:0;
const cf=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o};
const u2=x=>x.reduce((s,n)=>s+n,0);
const G=a=>{let o=[];for(let x of a){let y=rc(x);if(y){for(let v of cf(y)){typeof v=='number'?o.push(v):K(v)&&J(v)}}else o.push(n2(ev(x)))}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(!st(x,v))continue;let o=od(x,v);if(t==0){if(!o)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const gi=(a,i)=>Math.trunc(n2(ev(a[i])));
const al=(a,l,h)=>{if(a.length<l||a.length>h)throw e0};
const sd=(a,l)=>{al(a,1,2);let t=t2(ev(a[0]));let n=a.length==2?gi(a,1):1;return n<0?J(e0):l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,k)=>{al(a,1,1);let n=Math.floor(n2(ev(a[0])));return n<61||n>2958465?J(e3):Y(n,k)};
const H={
SUM:a=>N(u2(G(a))),
AVERAGE:a=>{let x=G(a);return x.length?N(u2(x)/x.length):e5},
MIN:a=>{let x=G(a);return x.length?Math.min(...x):0},
MAX:a=>{let x=G(a);return x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(let x of a){let y=rc(x);if(y){for(let v of cf(y))n+=typeof v=='number'}else{let v;try{v=ev(x)}catch(e){continue}if(v!==null)try{n2(v);n++}catch(e){}}}return n},
IF:a=>{al(a,2,3);let c=b2(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{al(a,3,4);let v=ev(a[0]);let y=rc(a[1]);let c=gi(a,2);let p=a.length==4?b2(ev(a[3])):true;if(c<1)throw e0;if(c>y[3]-y[1]+1)throw e2;let k=lk(v,cf(['g',y[1],y[2],y[1],y[4]]),p?1:0);if(k<0)throw e1;return V(y[1]+c-1,y[2]+k)},
INDEX:a=>{al(a,2,3);let y=rc(a[0]);let r=gi(a,1),c=1;if(a.length==3)c=gi(a,2);else if(y[2]==y[4]&&y[3]>y[1]){c=r;r=1}if(r<1||c<1)throw e0;if(r>y[4]-y[2]+1||c>y[3]-y[1]+1)throw e2;return V(y[1]+c-1,y[2]+r-1)},
MATCH:a=>{al(a,2,3);let v=ev(a[0]);let y=rc(a[1]);let t=1;if(a.length==3)t=Math.sign(gi(a,2));if(y[2]!=y[4]&&y[1]!=y[3])throw e1;let k=lk(v,cf(y),t);if(k<0)throw e1;return k+1},
CONCAT:a=>{let s='';for(let x of a){let y=rc(x);for(let v of y?cf(y):[ev(x)])s+=t2(v)}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{al(a,1,1);return t2(ev(a[0])).length},
DATE:a=>{al(a,3,3);let[y,m,d]=a.map(x=>Math.trunc(n2(ev(x))));let s=(Date.UTC(y,m-1,d)-Z)/864e5;return s>=61&&s<=2958465?s:J(e3)},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){switch(n[0]){
case'l':return n[1];
case'g':return n[1]==n[3]&&n[2]==n[4]?V(n[1],n[2]):J(e0);
case'n':throw e4;
case'u':{let v=ev(n[2]);if(n[1]=='+')return v;let x=n2(v);return -x||0}
case'p':return n2(ev(n[1]))/100;
case'f':{let f=H[n[1]];if(!f)throw e4;return f(n[2])}
case'b':return bn(n[1],ev(n[2]),ev(n[3]))}}
function bn(o,a,b){if(o=='&')return t2(a)+t2(b);
if(o[0]>'/'&&o!='^'){let x=od(a,b);return o=='='?x==0:o=='<>'?x!=0:o=='<'?x<0:o=='>'?x>0:o=='<='?x<=0:x>=0}
let x=n2(a),y=n2(b);
return o=='+'?N(x+y):o=='-'?N(x-y):o=='*'?N(x*y):o=='/'?y==0?e5:N(x/y):x==0?y==0?e3:y<0?e5:0:(p=>Number.isNaN(p)?e3:N(p))(x**y)}
const fm=v=>K(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
return F.map(x=>x.g+'\t'+fm(V(x.c,x.r))+'\n').join('')}
for(let id of f.readdirSync(I)){let o=O+'/'+id;f.mkdirSync(o,{recursive:true});f.writeFileSync(o+'/values.txt',S(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
