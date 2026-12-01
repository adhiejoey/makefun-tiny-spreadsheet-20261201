import{mkdirSync as J,readdirSync as K,readFileSync as H,writeFileSync as Q}from'fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,
E=c=>({t:'e',v:c}),N=v=>({t:'n',v}),S=v=>({t:'s',v}),B=v=>({t:'b',v}),
e=v=>v.t=='e',o=x=>x&&typeof x=='object',
VE='#VALUE!',DE='#DIV/0!',UE='#NUM!',FE='#REF!',AE='#N/A',ME='#NAME?',CE='#CIRC!',
BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},
FN=['SUM','AVERAGE','MIN','MAX','COUNT','CONCAT','IF','VLOOKUP','INDEX','MATCH','LEFT','RIGHT','LEN','DATE','YEAR','MONTH','DAY'],
AM=[199,199,199,199,199,199,203,304,203,203,102,102,101,303,101,101,101],
R=(c,r)=>String.fromCharCode(64+c)+r;
function tn(v){if(v.t=='s'){const m=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?)(%?)\s*$/.exec(v.v);
if(!m)return E(VE);const n=Number(m[1]);return m[2]?n/100:n}
return v.t=='e'?v:v.t=='n'?v.v:v.t=='b'?(v.v?1:0):0}
function tx(v){return v.t=='s'?v.v:v.t=='z'?'':v.t=='b'?(v.v?'TRUE':'FALSE'):v.t=='e'?v:''+(+v.v.toPrecision(15))}
function tb(v){if(v.t=='s'){const l=v.v.toLowerCase();return l=='true'?true:l=='false'?false:E(VE)}
return v.t=='b'?v.v:v.t=='n'?v.v!==0:v.t=='z'?false:v}
function cp(a,b){const k=(v,u)=>v.t=='z'?['nsb'.indexOf(u.t),u.t=='n'?0:u.t=='s'?'':false]:['nsb'.indexOf(v.t),v.t=='s'?v.v.toLowerCase():v.v];
const A=k(a,b),B=k(b,a);return A[0]!=B[0]?A[0]-B[0]:A[1]<B[1]?-1:A[1]>B[1]?1:0}
function lk(v,g,ty,G){let last=-1,i=-1,L=[];
for(let r=g[1];r<=g[3];r++)for(let c=g[0];c<=g[2];c++)L.push(G(c,r));
for(let c of L){i++;if(c.t=='z'||e(c)||c.t!=v.t)continue;const k=cp(c,v);
if(ty==0){if(k==0)return i}
else{if(ty==1?k<=0:k>=0)last=i;else break}}
return ty==0?-1:last}
function bi(q,L,R){return G=>{const l=L(G);if(e(l))return l;const r=R(G);if(e(r))return r;
if(q=='&'){const a=tx(l),b=tx(r);if(o(a))return a;if(o(b))return b;return S(a+b)}
if('=<>'.includes(q[0])){const c=cp(l,r);
return B(q=='='?c==0:q=='<>'?c!=0:q=='<'?c<0:q=='>'?c>0:q=='<='?c<=0:c>=0)}
const a=tn(l);if(o(a))return a;const b=tn(r);if(o(b))return b;
const x=q!='/'&&q!='^'?(q=='+'?a+b:q=='-'?a-b:a*b):q=='/'?(b==0?E(DE):a/b):a==0&&b==0?E(UE):a==0&&b<0?E(DE):Math.pow(a,b);
if(o(x))return x;if(!isFinite(x))return E(UE);return N(x)}}
function nm(X,G){const v=X(G);if(e(v))return v;return tn(v)}
function ps(s){s=s.replace(/"((?:[^"]|"")*)"|\$| /g,(m,q)=>q===undefined?'':m);
let p=0;const rf=[];
const ex=m=>{let l=un();for(;;){let o=s[p];const c=s[p+1];if(c=='='||c=='>')o+=c;const b=BP[o];
if(!b||b<m)break;p+=o.length;l=bi(o,l,ex(b+1))}return l};
const un=()=>{const c=s[p];if(c=='-'||c=='+'){p++;const X=un();
return G=>{const v=X(G);if(c=='+')return v;if(e(v))return v;const a=tn(v);if(o(a))return a;return N(-a)}}
let x=pr();while(s[p]=='%'){p++;const X=x;
x=G=>{const a=nm(X,G);if(o(a))return a;return N(a/100)}}return x};
const rr=()=>{const m=/^([A-Z])(\d+)/i.exec(s.slice(p));if(!m)return 0;p+=m[0].length;
return[m[1].charCodeAt(0)&31,+m[2]]};
const pr=()=>{let m;
if(s[p]=='"'){const w=/"((?:[^"]|"")*)"/.exec(s.slice(p)),t=w[1].replace(/""/g,'"');p+=w[0].length;
return()=>S(t)}
if((m=/^\d*\.?\d+/.exec(s.slice(p)))){p+=m[0].length;const n=+m[0];return()=>N(n)}
if((m=rr())){const c=m[0],r=m[1];rf.push(R(c,r));
if(s[p]==':'){p++;const u=rr(),g=[c,r,u[0],u[1]];
for(let y=g[1];y<=g[3];y++)for(let x=g[0];x<=g[2];x++)rf.push(R(x,y));
const f=()=>E(VE);f.g=g;return f}
const f=G=>G(c,r);f.g=[c,r,c,r];return f}
if((m=/^[A-Z]\w*/i.exec(s.slice(p)))){p+=m[0].length;const w=m[0].toUpperCase();
if(s[p]=='('){p++;const a=[];while(s[p]!=')'){a.push(ex(1));if(s[p]==',')p++}
p++;return G=>cl(w,a,G)}
if(w=='TRUE'||w=='FALSE')return()=>B(w=='TRUE');return()=>E(ME)}
if(s[p]=='('){p++;const x=ex(1);p++;return x}
p++;return()=>E(ME)};
const F=ex(1);F.refs=rf;return F}
function vs(A,G){const a=[];for(let x of A){const g=x.g;
if(g){for(let r=g[1];r<=g[3];r++)for(let c=g[0];c<=g[2];c++)a.push([G(c,r),1])}
else a.push([x(G),0])}return a}
function na(A,j,G){const x=nm(A[j],G);if(o(x))return x;return Math.trunc(x)}
function cl(w,A,G){const i=FN.indexOf(w),a=AM[i];
if(i<0)return E(ME);
if(A.length<(a/100|0)||A.length>a%100)return E(VE);
if(i<4){const a=vs(A,G),n=[];for(let[v,r]of a){if(e(v))return v;
const x=r?v.t=='n'?v.v:NaN:tn(v);if(o(x))return x;if(x==x)n.push(x)}
let s=0,x;for(x of n)s+=x;
if(i==0){if(!isFinite(s))return E(UE);return N(s)}
if(i==1){if(!n.length)return E(DE);const x=s/n.length;if(!isFinite(x))return E(UE);return N(x)}
return N(n.length?Math[i==2?'min':'max'](...n):0)}
if(i==4){let k=0;for(let[v,r]of vs(A,G)){if(r?v.t=='n':v.t!='z'&&!o(tn(v)))k++}return N(k)}
if(i==5){let y='';for(let[v]of vs(A,G)){if(e(v))return v;const s=tx(v);if(o(s))return s;y+=s}return S(y)}
if(i==6){const c=A[0](G);if(e(c))return c;const b=tb(c);if(o(b))return b;
return b?A[1](G):A.length>2?A[2](G):B(false)}
if(i==7){const v=A[0](G);if(e(v))return v;if(v.t=='z')return E(AE);const g=A[1].g;if(!g)return E(VE);
const ci=na(A,2,G);if(o(ci))return ci;
const z=A.length>3?A[3](G):B(true);if(e(z))return z;const ap=tb(z);if(o(ap))return ap;
if(ci<1)return E(VE);if(ci>g[2]-g[0]+1)return E(FE);
const ix=lk(v,[g[0],g[1],g[0],g[3]],ap?1:0,G);if(ix<0)return E(AE);return G(g[0]+ci-1,g[1]+ix)}
if(i==8){const g=A[0].g;if(!g)return E(VE);
const r0=na(A,1,G);if(o(r0))return r0;let ri=r0,ci=1,w=g[2]-g[0]+1,h=g[3]-g[1]+1;
if(A.length>2){const c2=na(A,2,G);if(o(c2))return c2;ci=c2}
else if(h==1&&w>1){ci=ri;ri=1}
if(ri<1||ci<1)return E(VE);if(ri>h||ci>w)return E(FE);
return G(g[0]+ci-1,g[1]+ri-1)}
if(i==9){const v=A[0](G);if(e(v))return v;if(v.t=='z')return E(AE);const g=A[1].g;if(!g)return E(VE);
let ty=1;if(A.length>2){const t=na(A,2,G);if(o(t))return t;ty=t>0?1:t<0?-1:0}
if(g[3]>g[1]&&g[2]>g[0])return E(AE);
const ix=lk(v,g,ty,G);if(ix<0)return E(AE);return N(ix+1)}
if(i==10||i==11){const t=A[0](G);if(e(t))return t;const s=tx(t);if(o(s))return s;
const m=A.length>1?na(A,1,G):1;if(o(m))return m;
if(m<0)return E(VE);
return S(i==10?s.slice(0,m):m?s.slice(-m):'')}
if(i==12){const t=A[0](G);if(e(t))return t;const s=tx(t);if(o(s))return s;return N(s.length)}
if(i==13){const a=[];for(let j=0;j<3;j++){const x=na(A,j,G);if(o(x))return x;a.push(x)}
const y=a[0],m=a[1],d=a[2];if(y<1900||y>9999)return E(UE);
const s=(Date.UTC(y,m-1,d)/864e5|0)+25569;
if(s<61||s>2958465)return E(UE);return N(s)}
const s=na(A,0,G);if(o(s))return s;if(s<61||s>2958465)return E(UE);
const d=new Date((s-25569)*864e5);
return N(w=='YEAR'?d.getUTCFullYear():w=='MONTH'?d.getUTCMonth()+1:d.getUTCDate())}
function bk(txt){const C={},fr=[];
const rc=r=>{const sn={[r]:1},st=[r];
while(st.length){const x=st.pop();for(const y of C[x].f.refs){if(y==r)return 1;
if(!sn[y]&&C[y]?.f){sn[y]=1;st.push(y)}}}return 0};
for(let line of txt.split('\n')){if(!line)continue;const[ref,ct]=line.split('\t');
C[ref]=ct[0]=='='?{f:ps(ct.slice(1))}:ct[0]=="'"?S(ct.slice(1)):ct=='TRUE'||ct=='FALSE'?B(ct[0]=='T'):/^-?\d*\.?\d+$/.test(ct)?N(+ct):S(ct);
if(ct[0]=='=')fr.push(ref)}
const cy={},mm={};
for(let r of fr)if(rc(r))cy[r]=1;
function get(c,r){const ref=R(c,r),cc=C[ref];
if(!cc)return{t:'z'};if(!cc.f)return cc;if(cy[ref])return E(CE);
let v=mm[ref];if(v)return v;try{v=cc.f(get)}catch{v=E(VE)}
mm[ref]=v;return v}
let o='';for(let ref of fr){const c=ref.charCodeAt(0)&31,r=+ref.slice(1),v=get(c,r);
o+=ref+'\t'+({n:''+v.v,s:JSON.stringify(v.v),b:v.v?'TRUE':'FALSE',e:v.v,z:'0'})[v.t]+'\n'}
return o}
for(let d of K(I)){const o=O+'/'+d;J(o,{recursive:true});
Q(o+'/values.txt',bk(H(I+'/'+d+'/workbook.txt','utf8')))}
