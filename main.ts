import fs from'fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,
E=v=>({t:'e',v}),N=v=>({t:'n',v}),S=v=>({t:'s',v}),B=v=>({t:'b',v}),
o=x=>x.t=='e',
VE='#VALUE!',DE='#DIV/0!',UE='#NUM!',FE='#REF!',AE='#N/A',ME='#NAME?',CE='#CIRC!',
BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},
FN='SUM AVERAGE MIN MAX COUNT CONCAT IF VLOOKUP INDEX MATCH LEFT RIGHT LEN DATE YEAR MONTH DAY'.split` `,
MN='11111123221113111',MX='34332213111',
R=(c,r)=>String.fromCharCode(64+c)+r;
function tn(v){if(v.t=='s'){const m=/^\s*([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)(%?)\s*$/.exec(v.v);
if(!m)return E(VE);return+m[1]/(m[2]?100:1)}
return o(v)?v:v.t=='n'?v.v:v.t=='b'?+v.v:0}
function tx(v){return v.t=='s'?v.v:v.t=='z'?'':v.t=='b'?String(v.v).toUpperCase():o(v)?v:''+ +v.v.toPrecision(15)}
function tb(v){if(v.t=='s'){const l=v.v.toLowerCase();return{true:1,false:0}[l]??E(VE)}
return v.t=='b'?v.v:v.t=='n'?v.v!==0:v.t=='z'?false:v}
function cp(a,b){const g=v=>'nsb'.indexOf(v.t),k=(v,u)=>[g(v.t=='z'?u:v),v.t=='z'?{n:0,s:'',b:false}[u.t]:v.t=='s'?v.v.toLowerCase():v.v],A=k(a,b),B=k(b,a);return A[0]-B[0]||(A[1]<B[1]?-1:A[1]>B[1]?1:0)}
function lk(v,g,ty,G,f){let last=-1,i=-1;for(let r=g[1];r<=g[3];r++)for(let x=g[0];x<=(f?g[0]:g[2]);x++){i++;const c=G(x,r);if(c.t=='z'||o(c)||c.t!=v.t)continue;const k=cp(c,v);if(ty==0?k==0:ty==1?k<=0:k>=0){if(!ty)return i;last=i}else if(ty)break}return last}
function bi(q,L,R){return G=>{const l=L(G);if(o(l))return l;const r=R(G);if(o(r))return r;if(q=='&')return S(tx(l)+tx(r));if('=<>'.includes(q[0])){const c=cp(l,r);return B(q=='='?c==0:q=='<>'?c!=0:q=='<'?c<0:q=='>'?c>0:q=='<='?c<=0:c>=0)}const a=tn(l);if(o(a))return a;const b=tn(r);if(o(b))return b;const x={'+':a+b,'-':a-b,'*':a*b,'/':b?a/b:E(DE),'^':a==0?(b==0?E(UE):b<0?E(DE):0):a**b}[q];return o(x)?x:!isFinite(x)?E(UE):N(x)}}
function ps(s){s=s.replace(/"((?:[^"]|"")*)"|\$| /g,(m,q)=>q==null?'':m);
let p=0;const rf=[],sl=()=>s.slice(p);
const ex=m=>{let l=un();for(;;){let o=s[p];if(BP[o+s[p+1]])o+=s[p+1];if(!BP[o]||BP[o]<m)break;p+=o.length;l=bi(o,l,ex(BP[o]+1))}return l};
const un=()=>{const c=s[p];if(c=='-'||c=='+'){p++;const X=un();return G=>{const v=X(G);if(o(v)||c=='+')return v;const a=tn(v);return o(a)?a:N(-a)}}
let x=pr();while(s[p]=='%'){p++;const X=x;x=G=>{const v=X(G);const a=o(v)?v:tn(v);return o(a)?a:N(a/100)}}return x};
const rr=()=>{const m=/^([A-Z])(\d+)/i.exec(sl());if(!m)return 0;p+=m[0].length;return[m[1].charCodeAt(0)&31,+m[2]]};
const pr=()=>{let m;
if(s[p]=='"'){const w=/"((?:[^"]|"")*)"/.exec(sl()),t=w[1].replace(/""/g,'"');p+=w[0].length;return()=>S(t)}
if((m=/^\d*\.?\d+/.exec(sl()))){p+=m[0].length;return()=>N(+m[0])}
if((m=rr())){const c=m[0],r=m[1];rf.push(R(c,r));let g;if(s[p]==':'){p++;const u=rr();g=[c,r,u[0],u[1]];for(let y=g[1];y<=g[3];y++)for(let x=g[0];x<=g[2];x++)rf.push(R(x,y))}const f=g?()=>E(VE):G=>G(c,r);return f.g=g||[c,r,c,r],f}
if((m=/^[A-Z]+/i.exec(sl()))){p+=m[0].length;const w=m[0].toUpperCase();if(s[p]=='('){p++;const a=[];while(s[p]!=')')a.push(ex(1)),s[p]==','&&p++;p++;return G=>cl(w,a,G)}return()=>({TRUE:B(true),FALSE:B(false)})[w]||E(ME)}
if(s[p]=='('){p++;const x=ex(1);return p++,x}
p++;return()=>E(ME)};
const F=ex(1);F.refs=rf;return F}
function vs(A,G){const a=[];for(let x of A){const g=x.g;if(g)for(let r=g[1];r<=g[3];r++)for(let c=g[0];c<=g[2];c++)a.push([G(c,r),1]);else a.push([x(G),0])}return a}
function na(A,j,G){const v=A[j](G);const x=o(v)?v:tn(v);return o(x)?x:Math.trunc(x)}
function cl(w,A,G){const i=FN.indexOf(w);
if(i<0)return E(ME);
if(A.length<+MN[i]||A.length>(i<6?99:+MX[i-6]))return E(VE);
if(i<4){const a=vs(A,G),n=[];for(let[v,r]of a){if(o(v))return v;const x=r?v.t=='n'?v.v:NaN:tn(v);if(o(x))return x;x==x&&n.push(x)}let s=0,x;for(x of n)s+=x;
if(i==0)return!isFinite(s)?E(UE):N(s)
if(i==1)return!n.length?E(DE):!isFinite(s/n.length)?E(UE):N(s/n.length)
return N(n.length?Math[i==2?'min':'max'](...n):0)}
if(i==4)return N(vs(A,G).filter(([v,r])=>r?v.t=='n':v.t!='z'&&!o(tn(v))).length);
if(i==5){let y='';for(let[v]of vs(A,G)){if(o(v))return v;y+=tx(v)}return S(y)}
if(i==6){const b=tb(A[0](G));if(o(b))return b;
return b?A[1](G):A[2]?A[2](G):B(false)}
if(i==7){const v=A[0](G);if(o(v))return v;if(v.t=='z')return E(AE);const g=A[1].g;if(!g)return E(VE);
const ci=na(A,2,G);if(o(ci))return ci;
const ap=tb(A[3]?A[3](G):B(true));if(o(ap))return ap;
if(ci<1||ci>g[2]-g[0]+1)return E(ci<1?VE:FE);
const ix=lk(v,g,ap,G,1);if(ix<0)return E(AE);return G(g[0]+ci-1,g[1]+ix)}
if(i==8){const g=A[0].g;if(!g)return E(VE);
const r0=na(A,1,G);if(o(r0))return r0;let ri=r0,ci=1,w=g[2]-g[0]+1,h=g[3]-g[1]+1;
if(A[2]){ci=na(A,2,G);if(o(ci))return ci}
else if(h==1&&w>1){ci=ri;ri=1}
if(ri<1||ci<1)return E(VE);if(ri>h||ci>w)return E(FE);
return G(g[0]+ci-1,g[1]+ri-1)}
if(i==9){const v=A[0](G);if(o(v))return v;if(v.t=='z')return E(AE);const g=A[1].g;if(!g)return E(VE);
const t=A[2]?na(A,2,G):1;if(o(t))return t;let ty=Math.sign(t);
if(g[3]>g[1]&&g[2]>g[0])return E(AE);
const ix=lk(v,g,ty,G);if(ix<0)return E(AE);return N(ix+1)}
if(i==10||i==11){const t=A[0](G);if(o(t))return t;const s=tx(t);
const m=A[1]?na(A,1,G):1;if(o(m))return m;
if(m<0)return E(VE);
return S(i==10?s.slice(0,m):m?s.slice(-m):'')}
if(i==12){const t=A[0](G);if(o(t))return t;return N(tx(t).length)}
if(i==13){const a=[0,1,2].map(j=>na(A,j,G)),x=a.find(o);if(x)return x;const[y,m,d]=a;if(y<1900||y>9999)return E(UE);
const s=(Date.UTC(y,m-1,d)/864e5|0)+25569;
return s<61||s>2958465?E(UE):N(s)}
const s=na(A,0,G);if(o(s))return s;const d=new Date((s-25569)*864e5);
return s<61||s>2958465?E(UE):N(w=='YEAR'?d.getUTCFullYear():w=='MONTH'?d.getUTCMonth()+1:d.getUTCDate())}
function bk(txt){const C={},fr=[];
const rc=r=>{const s={[r]:1},d=x=>C[x].f.refs.some(y=>y==r||!s[y]&&C[y]?.f&&(s[y]=1,d(y)));return d(r)?1:0};
for(let line of txt.split('\n').filter(Boolean)){const[ref,ct]=line.split('\t');const q=ct[0],u=ct.slice(1);
C[ref]=q=='='?{f:ps(u)}:q=="'"?S(u):ct=='TRUE'||ct=='FALSE'?B(q=='T'):/^-?\d*\.?\d+$/.test(ct)?N(+ct):S(ct);
if(q=='=')fr.push(ref)}
const cy={},mm={};
for(let r of fr)if(rc(r))cy[r]=1;
function get(c,r){const ref=R(c,r),cc=C[ref];
if(!cc?.f)return cc||{t:'z'};
let v=mm[ref]||cy[ref]&&E(CE);if(v)return v;try{v=cc.f(get)}catch{v=E(VE)}
mm[ref]=v;return v}
let o='';for(let ref of fr){const c=ref.charCodeAt(0)&31,r=+ref.slice(1),v=get(c,r);
o+=ref+'\t'+(v.t=='s'?JSON.stringify(v.v):v.t=='b'?(v.v?'TRUE':'FALSE'):v.t=='z'?'0':v.v)+'\n'}
return o}
for(let d of fs.readdirSync(I)){try{fs.mkdirSync(O+'/'+d)}catch{}fs.writeFileSync(O+'/'+d+'/values.txt',bk(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')))}
