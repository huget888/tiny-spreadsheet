import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const F=c=>{throw c},D='#VALUE!',U='#DIV/0!',W='#NUM!',N=x=>isFinite(x)?x:F(W);
const C=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|([<>=]+|[-+*/^&])|([%(),]))/g;
const P=s=>{let t=[...s.matchAll(T)],i=0;const o=v=>t[i]&&t[i].includes(v);
const R={'&':1,'+':2,'-':2,'*':3,'/':3,'^':4};
const k=p=>{let a=u();while(t[i]?.[5]&&(R[t[i][5]]??0)>=p){let q=t[i++][5];a=[7,q,a,k(R[q]+1||1)]}return a};
const y=()=>{let q=t[i++];if(!q)throw 0;
if(q[1]!==undefined)return[0,+q[1]];
if(q[2]!==undefined)return[0,q[2].slice(1,-1).replace(/""/g,'"')];
if(q[3]!==undefined){let p=q[3].replace(/\$/g,'').split(':'),a=C(p[0]);if(p.length<2)return[1,a[0],a[1]];let b=C(p[1]);return[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(q[4]!==undefined){let w=q[4].toUpperCase();if(o('(')){i++;let a=[];if(!o(')'))do{a.push(k(0))}while(o(',')&&i++);if(!o(')'))throw 0;i++;return[4,w,a]}return w=='TRUE'||w=='FALSE'?[0,w=='TRUE']:[3,w]}
if(q[6]=='('){let a=k(0);if(!o(')'))throw 0;i++;return a}throw 0};
const u=()=>{let a=o('-')||o('+')?[5,t[i++][5],u()]:y();for(;o('%');i++)a=[6,a];return a};
let z=k(0);if(t[i])throw 0;return z};
const H=-2209161600000;
const S=e=>{
let M={},l=[],G=0;
const E=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
for(let a of e){a.y=a.x[0]=='=';if(a.y)a.q=P(a.x.slice(1));else a.v=a.x[0]=="'"?a.x.slice(1):({TRUE:true,FALSE:false})[a.x]??(/^-?\d+(\.\d+)?$/.test(a.x)?+a.x:a.x);M[a.r*32+a.c]=a;a.y&&l.push(a)}
for(let a of l){G++;a.m=G;const w=n=>{if(n[0]>0&&n[0]<3){let q=E(n);for(let g of l)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4]){if(g==a){a.z=1;return}if(g.m!=G){g.m=G;w(g.q)}}}else for(let b of n[0]==4?n[2]:n.slice(n[0]==6?1:2))w(b)};w(a.q)}
const v=(c,r)=>{let a=M[r*32+c];if(a&&a.y){if(a.z)F('#CIRC!');if(a.v==null)a.v=j(a.q)??0;return a.v}return a?a.v:null};
const Y=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const A=n=>typeof n=='number'?n:n===null?0:typeof n=='boolean'?n?1:0:(m=>m?+m[1]/(m[4]?100:1):F(D))(Y.exec(n));
const B=n=>typeof n=='string'?n:n===null?'':typeof n=='boolean'?n?'TRUE':'FALSE':+n.toPrecision(15)+'';
const _=n=>typeof n=='boolean'?n:n===null?false:typeof n=='number'?n!==0:({TRUE:true,FALSE:false})[n.toUpperCase()]??F(D);
const k=n=>typeof n=='number'?0:typeof n=='string'?1:2;
const O=(a,b)=>{a??=[0,'',false][k(b)];b??=[0,'',false][k(a)];let p=k(a),q=k(b);if(p-q)return p<q?-1:1;if(p==1){let x=a.toLowerCase(),y=b.toLowerCase();return(x>y)-(x<y)}return(a>b)-(a<b)};
const Z=(q,s)=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++){if(s){try{o.push(v(c,r))}catch{o.push(null)}}else o.push(v(c,r))}return o};
const $=a=>{let o=[];for(let x of a){let q=E(x);if(q)for(let y of Z(q))typeof y=='number'&&o.push(y);else o.push(A(j(x)))}return o};
const L=(y,a,t)=>{let f=-1,i=-1;for(let x of a){i++;if(x==null||k(x)!=k(y))continue;let o=O(x,y);if(!t){if(!o)return i}else if(t==1?o<=0:o>=0)f=i;else break}return f};
const Q=(a,i)=>Math.trunc(A(j(a[i])));
const R=a=>{let y=j(a[0]);if(y==null)F('#N/A');let q=E(a[1]);if(!q)F(D);return[y,q]};
const s=(a,l)=>{let t=B(j(a[0]));let n=a.length<2?1:Q(a,1);if(n<0)F(D);return l?t.slice(0,n):t.slice(-n||t.length)};
const p=(a,g)=>{if(a.length!=1)F(D);let n=Math.floor(A(j(a[0])));if(n<61||n>2958465)F(W);return+new Date(H+n*864e5).toISOString().slice(0,10).split('-')[g]};
const X={
SUM(a){return N($(a).reduce((s,y)=>s+y,0))},
AVERAGE(a){let x=$(a);if(!x.length)F(U);return N(x.reduce((s,y)=>s+y,0)/x.length)},
MIN(a){let x=$(a);return x.length?Math.min(...x):0},
MAX(a){let x=$(a);return x.length?Math.max(...x):0},
COUNT(a){let n=0;for(let x of a){let q=E(x);if(q){for(let y of Z(q,1))typeof y=='number'&&n++;continue}let y;try{y=j(x)}catch{continue}n+=+(y!=null&&(k(y)!=1||Y.test(y)))}return n},
IF:[a=>_(j(a[0]))?j(a[1]):a.length==3?j(a[2]):false,2,3],
VLOOKUP:[a=>{let[y,q]=R(a);let c=Q(a,2);let n=a.length<4||_(j(a[3]));if(c<1)F(D);if(c>q[3]-q[1]+1)F('#REF!');let k=L(y,Z([2,q[1],q[2],q[1],q[4]],1),n?1:0);if(k<0)F('#N/A');return v(q[1]+c-1,q[2]+k)},3,4],
INDEX:[a=>{let q=E(a[0]);if(!q)F(D);let r=Q(a,1),c=1;if(a.length==3)c=Q(a,2);else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)F(D);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)F('#REF!');return v(q[1]+c-1,q[2]+r-1)},2,3],
MATCH:[a=>{let[y,q]=R(a);let t=a.length<3?1:Math.sign(Q(a,2));if(q[2]!=q[4]&&q[1]!=q[3])F('#N/A');let k=L(y,Z(q,1),t);return k<0?F('#N/A'):k+1},2,3],
CONCAT(a){let s='';for(let x of a){let q=E(x);for(let y of q?Z(q):[j(x)])s+=B(y)}return s},
LEFT:[a=>s(a,1),1,2],RIGHT:[a=>s(a,0),1,2],
LEN:[a=>B(j(a[0])).length,1,1],
DATE:[a=>{let y=Q(a,0),n=Q(a,1),d=Q(a,2);if(y<1900||y>9999)F(W);let z=(Date.UTC(y,n-1,d)-H)/864e5;return z<61||z>2958465||z!=z?F(W):z},3,3],
YEAR:a=>p(a,0),MONTH:a=>p(a,1),DAY:a=>p(a,2)};
function j(n){switch(n[0]){case 0:return n[1];case 1:return v(n[1],n[2]);case 5:return n[1]=='+'?j(n[2]):-A(j(n[2]))||0;case 6:return A(j(n[1]))/100;case 4:{let f=X[n[1]];if(!f||n[1][0]=='_')F('#NAME?');return f.length>1?(n[2].length<f[1]||n[2].length>f[2]?F(D):f[0](n[2])):f(n[2])}case 7:return b(n[1],n[2],n[3]);default:F(n[0]==2?D:'#NAME?')}}
function b(o,u,w){let a=j(u);if(o=='&')return B(a)+B(j(w));if('=<>'.includes(o[0])){let p=O(a,j(w));return p<0?o[0]=='<':p>0?o[0]=='>'||o=='<>':o=='='||o[1]=='='}let x=A(a),y=A(j(w));if(o!='/'&&o!='^')return N(o=='+'?x+y:o=='-'?x-y:x*y);if(o=='/')return y==0?F(U):N(x/y);if(x==0&&y<=0)return F(y?U:W);return isNaN(x**y)?F(W):N(x**y)}
return v};
for(let d of fs.readdirSync(I)){let A=[];for(let l of fs.readFileSync(I+'/'+d+'/workbook.txt','utf8').split('\n')){if(!l)continue;let p=l.split('\t'),q=C(p[0]);A.push({f:p[0],c:q[0],r:q[1],x:p[1]})}let V=S(A),o='';for(let a of A)if(a.x[0]=='='){try{let v=V(a.c,a.r);o+=a.f+'\t'+(v===null?'0':typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE')+'\n'}catch(e){o+=a.f+'\t'+e+'\n'}}fs.mkdirSync(O+'/'+d,{recursive:true});fs.writeFileSync(O+'/'+d+'/values.txt',o)}
