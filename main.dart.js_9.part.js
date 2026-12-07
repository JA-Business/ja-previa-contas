((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
fn(d){var x
A:{if(typeof d=="number"){x=d
break A}if(typeof d=="string"){x=A.d1(d)
break A}x=null
break A}return x},
q1(d){var x=C.fn(d)
x=x==null?null:B.h.am(x)
return x==null?0:x},
c94(d){var x
A:{if("out_of_range"===d){x="pre\xe7o fora da faixa esperada"
break A}if("weekly_jump"===d){x="varia\xe7\xe3o semanal acima do limite"
break A}if("invalid_week"===d){x="semana inv\xe1lida"
break A}if("state_required"===d){x="sem UF"
break A}if("unknown_product"===d){x="produto fora do cat\xe1logo"
break A}if("invalid"===d){x="linha inv\xe1lida"
break A}x="recusada"
break A}return x},
bIX(b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3="week_from",a4="product_key",a5="state",a6=y.f,a7=a6.b(b0.h(0,"parse"))?A.bj(a6.a(b0.h(0,"parse")),y.N,y.z):B.b1,a8=a6.b(b0.h(0,"preview"))?A.bj(a6.a(b0.h(0,"preview")),y.N,y.z):B.b1,a9=a6.b(a8.h(0,"totals"))?A.bj(a6.a(a8.h(0,"totals")),y.N,y.z):B.b1
a6=a8.h(0,"preview_id")
a6=A.c(a6==null?"":a6)
x=a8.h(0,"status")
A.c(x==null?"":x)
x=a8.h(0,"expires_at")
x=x==null?a2:A.cs(A.c(x))
x=x==null?a2:x.fI()
w=b0.h(0,"source")
A.c(w==null?"":w)
w=b0.h(0,"source_ref")
w=A.c(w==null?"":w)
v=C.q1(a7.h(0,"weeks_kept"))
u=a7.h(0,a3)
u=u==null?a2:A.cs(A.c(u))
t=a7.h(0,"week_to")
t=t==null?a2:A.cs(A.c(t))
C.q1(a9.h(0,"rows_in"))
C.q1(a9.h(0,"rows_valid"))
s=C.q1(a9.h(0,"rows_rejected"))
r=C.q1(a9.h(0,"new"))
q=C.q1(a9.h(0,"changed"))
p=C.q1(a9.h(0,"same"))
o=A.a([],y.l)
for(n=A.bQ(a8.h(0,"by_product")),m=n.length,l=0;l<n.length;n.length===m||(0,A.m)(n),++l){k=n[l]
j=k.h(0,a4)
j=A.c(j==null?"":j)
i=k.h(0,"name")
i=A.c(i==null?"":i)
h=k.h(0,"unit")
h=A.c(h==null?"":h)
g=C.fn(k.h(0,"states"))
g=g==null?a2:B.h.am(g)
if(g==null)g=0
f=k.h(0,a3)
if(f!=null)A.cs(A.c(f))
f=k.h(0,"week_to")
if(f!=null)A.cs(A.c(f))
f=C.fn(k.h(0,"new"))
f=f==null?a2:B.h.am(f)
if(f==null)f=0
e=C.fn(k.h(0,"changed"))
e=e==null?a2:B.h.am(e)
if(e==null)e=0
d=C.fn(k.h(0,"same"))
d=d==null?a2:B.h.am(d)
if(d==null)d=0
a0=C.fn(k.h(0,"rejected"))
a0=a0==null?a2:B.h.am(a0)
o.push(new C.Ls(j,i,h,g,f,e,d,a0==null?0:a0))}n=A.a([],y.R)
for(m=A.bQ(a8.h(0,"rows")),j=m.length,l=0;l<m.length;m.length===j||(0,A.m)(m),++l){a1=m[l]
i=C.fn(a1.h(0,"row"))
if(i!=null)B.h.am(i)
i=a1.h(0,a4)
i=A.c(i==null?"":i)
h=a1.h(0,a5)==null||A.c(a1.h(0,a5)).length===0?a2:A.c(a1.h(0,a5))
g=a1.h(0,"reference_week")
g=g==null?a2:A.cs(A.c(g))
if(g==null)g=A.cr(1970,1,1,0,0,0,0)
f=C.fn(a1.h(0,"price"))
e=C.fn(a1.h(0,"previous_price"))
d=C.fn(a1.h(0,"change_pct"))
a0=a1.h(0,"status")
a0=A.c(a0==null?"":a0)
n.push(new C.Lt(i,h,g,f,e,d,a0,a1.h(0,"reason")==null?a2:A.c(a1.h(0,"reason"))))}return new C.Dk(a6,x,w,v,u,t,new C.aC9(s,r,q,p),o,n)},
bvR(d){var x,w,v,u,t="Confirme que \xe9 voc\xea",s=d instanceof A.aU?d:A.ez(d),r=s.c
if(r==null)x=null
else{r=r.h(0,"reason")
x=r==null?null:J.aR(r)}w=new C.bvS()
v=s.a
A:{if("offline"===v){r=w.$2("Sem conex\xe3o","Conecte-se \xe0 internet e tente de novo.")
break A}if("UPSTREAM_UNAVAILABLE"===v){r=w.$3$offerUpload("A CONAB n\xe3o respondeu",'N\xe3o deu para baixar o arquivo da CONAB agora. Baixe o PrecosSemanalUF.txt no portal e use "Enviar arquivo".',!0)
break A}if("LAYOUT_CHANGED"===v){r=w.$2("Este n\xe3o \xe9 o arquivo da CONAB",'O arquivo n\xe3o tem as 11 colunas do "Pre\xe7os agropecu\xe1rios Semanal UF". Confira o arquivo; se for o certo, a CONAB mudou o formato.')
break A}if("PAYLOAD_TOO_LARGE"===v){r=w.$2("Arquivo grande demais","O limite \xe9 de 25 MB.")
break A}u="VALIDATION_FAILED"===v
if(u&&x==="expired"){r=w.$3$expired("A pr\xe9via venceu","A pr\xe9via vale por 30 minutos. Gere outra para gravar.",!0)
break A}if(u&&x==="no_rows"){r=w.$2("Nenhuma cota\xe7\xe3o no arquivo","O arquivo n\xe3o trouxe linhas de soja, milho ou laranja nas semanas pedidas.")
break A}if(u){r=w.$2("Pedido inv\xe1lido",s.b)
break A}if("NOT_FOUND"===v){r=w.$3$expired("Pr\xe9via n\xe3o encontrada","Ela n\xe3o existe mais ou foi gerada por outra pessoa. Gere outra.",!0)
break A}if("CONFLICT"===v){r=w.$3$expired("Esta pr\xe9via j\xe1 foi gravada","Gere outra pr\xe9via para importar de novo.",!0)
break A}if("RATE_LIMITED"===v){r=w.$2("Muitas tentativas","O limite \xe9 de 20 pr\xe9vias e 20 grava\xe7\xf5es por hora. Tente mais tarde.")
break A}if("MFA_REQUIRED"===v){r=w.$3$needsMfa(t,"Esta tela exige a verifica\xe7\xe3o em duas etapas nesta sess\xe3o.",!0)
break A}r=B.c.bf(v,"FORBIDDEN")
if(r){r=w.$3$needsMfa(t,"Esta tela \xe9 s\xf3 da equipe da JA e exige a verifica\xe7\xe3o em duas etapas nesta sess\xe3o. Digite o c\xf3digo do autenticador e tente de novo.",!0)
break A}r=w.$2("N\xe3o deu certo",s.b)
break A}return r},
bYu(d){var x,w,v,u,t,s,r,q=d.h(0,"units")
if(y.j.b(q)){x=A.a([],y.s)
for(w=J.a2(q);w.p();)x.push(A.c(w.gA()))
v=x}else v=B.U
x=d.h(0,"catalog_unit")
u=A.c(x==null?"":x)
x=d.h(0,"product_key")
x=A.c(x==null?"":x)
w=d.h(0,"name")
w=A.c(w==null?"":w)
t=J.i(d.h(0,"per_state"),!0)
s=C.fn(d.h(0,"min_price"))
if(s==null)s=0
r=C.fn(d.h(0,"max_price"))
if(r==null)r=0
return new C.mB(x,w,u,t,s,r,v.length===0&&u.length!==0?A.a([u],y.s):v)},
aC9:function aC9(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.f=g},
Ls:function Ls(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=h
_.w=i
_.x=j
_.y=k},
Lt:function Lt(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k},
Dk:function Dk(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.c=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l},
Dl:function Dl(d,e){this.c=d
this.d=e},
nB:function nB(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.e=g
_.f=h
_.w=i},
bvS:function bvS(){},
mB:function mB(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
DG:function DG(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
_.a=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n
_.at=o
_.ax=p
_.ay=q},
DF:function DF(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=g},
lE:function lE(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.w=h
_.x=i
_.z=j
_.Q=k},
Fi:function Fi(d){this.a=d},
aRg:function aRg(d,e){this.a=d
this.b=e},
aRh:function aRh(d,e,f){this.a=d
this.b=e
this.c=f},
aRb:function aRb(d,e){this.a=d
this.b=e},
aRi:function aRi(d,e){this.a=d
this.b=e},
aRe:function aRe(d){this.a=d},
aRf:function aRf(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aRc:function aRc(d,e){this.a=d
this.b=e},
aRd:function aRd(d,e){this.a=d
this.b=e},
bwS:function bwS(){},
bwT:function bwT(){},
bwP:function bwP(){},
bwO:function bwO(){},
bF4(d){var x=0,w=A.y(y.W),v,u,t
var $async$bF4=A.z(function(e,f){if(e===1)return A.v(f,w)
for(;;)switch(x){case 0:t=b.G.document.createElement("input")
t.type="file"
t.accept=".txt,text/plain"
u=new A.ay($.aB,y.b)
t.onchange=A.iJ(new C.bxp(new C.bxr(t,new A.bu(u,y.G),d)))
t.click()
v=u.JT(B.zM,new C.bxq())
x=1
break
case 1:return A.w(v,w)}})
return A.x($async$bF4,w)},
bxr:function bxr(d,e,f){this.a=d
this.b=e
this.c=f},
bxp:function bxp(d){this.a=d},
bxq:function bxq(){},
bYy(){return new C.uW(null)},
q4(d){var x,w,v=B.l.j(Math.abs(d)),u=d<0?"-":""
for(x=v.length,w=0;w<x;++w){if(w>0&&B.l.bq(x-w,3)===0)u+="."
u+=v[w]}return u.charCodeAt(0)==0?u:u},
uW:function uW(d){this.a=d},
Tt:function Tt(){var _=this
_.w="conab"
_.x=13
_.as=_.Q=_.z=_.y=null
_.at="rejected"
_.d=$
_.c=_.a=null},
bbt:function bbt(d,e){this.a=d
this.b=e},
bbu:function bbu(d,e){this.a=d
this.b=e},
bbv:function bbv(d){this.a=d},
bbw:function bbw(d,e){this.a=d
this.b=e},
bbs:function bbs(d){this.a=d},
bbx:function bbx(d){this.a=d},
bby:function bby(d,e){this.a=d
this.b=e},
bbr:function bbr(d){this.a=d},
bbq:function bbq(d,e){this.a=d
this.b=e},
bbp:function bbp(d){this.a=d},
bbo:function bbo(d){this.a=d},
bbD:function bbD(d){this.a=d},
bbE:function bbE(d){this.a=d},
bbC:function bbC(d){this.a=d},
bbF:function bbF(d){this.a=d},
bbB:function bbB(d){this.a=d},
bbG:function bbG(d){this.a=d},
bbA:function bbA(d,e){this.a=d
this.b=e},
bbH:function bbH(d){this.a=d},
bbz:function bbz(d,e){this.a=d
this.b=e},
Hu:function Hu(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ag5:function ag5(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
b3W:function b3W(d,e){this.a=d
this.b=e},
Rr:function Rr(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aZc:function aZc(d,e){this.a=d
this.b=e},
afU:function afU(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
alS:function alS(d,e){this.c=d
this.a=e},
Bg:function Bg(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
akd:function akd(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bgU:function bgU(d,e){this.a=d
this.b=e},
amb:function amb(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ae1:function ae1(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ame:function ame(d){this.a=d},
amd:function amd(d,e){this.c=d
this.a=e},
TO:function TO(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bdS:function bdS(d,e){this.a=d
this.b=e},
Mo:function Mo(d){this.a=d},
Tu:function Tu(d,e,f){var _=this
_.y=_.x=_.w=null
_.Q=_.z=$
_.as=d
_.at=e
_.CW=_.ch=_.ay=_.ax=null
_.cx=f
_.d=$
_.c=_.a=null},
bbQ:function bbQ(d,e){this.a=d
this.b=e},
bbR:function bbR(d){this.a=d},
bbS:function bbS(d,e){this.a=d
this.b=e},
bbT:function bbT(d,e){this.a=d
this.b=e},
bbU:function bbU(d){this.a=d},
bbM:function bbM(d){this.a=d},
bbN:function bbN(d,e){this.a=d
this.b=e},
bbO:function bbO(d,e,f){this.a=d
this.b=e
this.c=f},
bbP:function bbP(d){this.a=d},
bbL:function bbL(d){this.a=d},
bbK:function bbK(d){this.a=d},
bc8:function bc8(){},
bc7:function bc7(d){this.a=d},
bc3:function bc3(d){this.a=d},
bc6:function bc6(d,e){this.a=d
this.b=e},
bc4:function bc4(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bbZ:function bbZ(d){this.a=d},
bbY:function bbY(d,e){this.a=d
this.b=e},
bc_:function bc_(d){this.a=d},
bbX:function bbX(d,e){this.a=d
this.b=e},
bc0:function bc0(d){this.a=d},
bbW:function bbW(d,e){this.a=d
this.b=e},
bc1:function bc1(d){this.a=d},
bbV:function bbV(d,e){this.a=d
this.b=e},
bc5:function bc5(d,e){this.a=d
this.b=e},
bc9:function bc9(d){this.a=d},
bc2:function bc2(d){this.a=d},
ai2:function ai2(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ai3:function ai3(d,e){this.c=d
this.a=e},
AT:function AT(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ai0:function ai0(d){this.a=d},
bbl:function bbl(){},
bbk:function bbk(d){this.a=d},
bbj:function bbj(d){this.a=d},
ai1:function ai1(d,e){this.c=d
this.a=e}},D
J=c[1]
A=c[0]
B=c[2]
E=c[10]
C=a.updateHolder(c[5],C)
D=c[19]
C.aC9.prototype={}
C.Ls.prototype={}
C.Lt.prototype={}
C.Dk.prototype={}
C.Dl.prototype={}
C.nB.prototype={}
C.mB.prototype={}
C.DG.prototype={}
C.DF.prototype={}
C.lE.prototype={}
C.Fi.prototype={
m0(d,e){return this.alS(d,e,e)},
alS(d,e,f){var x=0,w=A.y(f),v,u=2,t=[],s,r,q,p
var $async$m0=A.z(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.n(d.$0(),$async$m0)
case 7:r=h
v=r
x=1
break
u=2
x=6
break
case 4:u=3
p=t.pop()
s=A.a4(p)
r=A.ez(s)
throw A.l(r)
x=6
break
case 3:x=2
break
case 6:case 1:return A.w(v,w)
case 2:return A.v(t.at(-1),w)}})
return A.x($async$m0,w)},
yY(d){var x=y.f
if(x.b(d))return A.bj(d,y.N,y.z)
if(typeof d=="string"&&B.c.bf(B.c.hM(d),"{"))return A.bj(x.a(B.b8.jj(d,null)),y.N,y.z)
return B.b1},
aRW(d){return this.m0(new C.aRg(this,d),y.T)},
aRX(d,e){return this.m0(new C.aRh(this,d,e),y.T)},
aIb(d){return this.m0(new C.aRb(this,d),y.U)},
aTu(){return this.m0(new C.aRi(this,10),y.Y)},
aPx(){return this.m0(new C.aRe(this),y.B)},
aPy(d,e,f,g,h,i){return this.m0(new C.aRf(this,e,g,i,d,h,f),y.u)},
aPv(d){return this.m0(new C.aRc(this,d),y.A)},
aPw(){return this.m0(new C.aRd(this,20),y.D)},
$ibJz:1}
C.uW.prototype={
Z(){return new C.Tt()}}
C.Tt.prototype={
v4(d,e){return this.aC0(d,e)},
aC0(d,e){var x=0,w=A.y(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n
var $async$v4=A.z(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.y!=null){x=1
break}r.v(new C.bbt(r,d))
u=4
x=7
return A.n(e.$0(),$async$v4)
case 7:s.push(6)
x=5
break
case 4:u=3
n=t.pop()
q=A.a4(n)
if(r.c==null){s=[1]
x=5
break}p=C.bvR(q)
r.v(new C.bbu(r,p))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.v(new C.bbv(r))
x=s.pop()
break
case 6:case 1:return A.w(v,w)
case 2:return A.v(t.at(-1),w)}})
return A.x($async$v4,w)},
a4i(d){this.v(new C.bbw(this,d))},
aqD(){return this.v4("conab",new C.bbs(this))},
zG(){var x=0,w=A.y(y.H),v,u=this,t
var $async$zG=A.z(function(d,e){if(d===1)return A.v(e,w)
for(;;)switch(x){case 0:if(u.y!=null){x=1
break}x=3
return A.n(C.bF4(26214400),$async$zG)
case 3:t=e
if(t==null||u.c==null){x=1
break}if(t.c){u.v(new C.bbx(u))
x=1
break}x=4
return A.n(u.v4("upload",new C.bby(u,t)),$async$zG)
case 4:case 1:return A.w(v,w)}})
return A.x($async$zG,w)},
axq(){return this.v4("confirm",new C.bbr(this))},
am_(){var x=this.c
x.toString
return A.fw(x,new A.mD(new C.bbp(this),!1,null),null,"Verifica\xe7\xe3o em duas etapas")},
q(d){var x=this,w=null,v=A.C(d,B.w,y.w).w.a.a<760,u=x.gY().L($.tD(),y.t),t=x.z,s=x.Q,r=x.as,q=A.aW(w,w,A.f("Importa\xe7\xe3o da CONAB",w,w,w,w,A.h(v?22:26,B.J,B.j).iS(1.2,-0.4),w,w),!1,w,w,!1,w,!1,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),p=A.f("Tela interna da equipe da JA. Importa\xe7\xe3o semanal da CONAB (soja, milho, trigo, caf\xe9 e laranja) e lan\xe7amento manual de cota\xe7\xf5es por UF e semana.",w,w,w,w,A.h(v?15:14,B.q,B.f),w,w),o=x.w,n=y.p
o=A.a([new A.aK(B.B,w,w,new A.j3("Mercado",new C.bbD(d),!1,B.nI,w),w),B.R,q,B.ai,p,B.R,A.bk(B.a4,A.a([new C.TO("CONAB semanal",o==="conab",new C.bbE(x),w),new C.TO("Lan\xe7amento manual",o==="manual",new C.bbF(x),w)],n),B.ap,8,8),B.aE],n)
if(u==null)o.push(D.a5L)
else if(x.w==="manual")o.push(D.atw)
else{v=x.gaFY()
u=A.a([new C.ag5(x.x,x.y,new C.bbG(x),x.gaqC(),v,w)],n)
if(r!=null){q=r.a
v=q[3]?v:w
B.b.n(u,A.a([B.R,new C.afU(r,v,q[2]?x.galZ():w,w)],n))}if(s!=null)B.b.n(u,A.a([B.R,new C.alS(s,w)],n))
if(t!=null)B.b.n(u,A.a([B.R,new C.akd(t,x.at,new C.bbH(x),w),B.R,new C.ae1(t,x.y==="confirm",x.gaxp(),w)],n))
u.push(B.R)
u.push(D.aQN)
B.b.n(o,u)}return new A.iv(w,B.cd,w,new A.bt(D.WJ,A.u(o,B.u,w,B.d,B.e),w),w)}}
C.Hu.prototype={
q(d){var x=null,w=A.a([A.I(A.aW(x,x,A.f(""+this.c+". "+this.d,x,x,x,x,A.h(16,B.J,B.j),x,x),!1,x,x,!1,x,!1,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),1)],y.p),v=this.e
if(v!=null)w.push(A.f(v,x,x,x,x,A.h(12,B.r,B.f),x,x))
return A.B(w,B.p,x,B.d,B.e,x)}}
C.ag5.prototype={
q(d){var x,w,v,u,t=this,s=null,r=A.C(d,B.w,y.w).w.a.a<760,q=t.d,p=q==="conab",o=p||q==="upload",n=r?16:20,m=A.S(16),l=A.a5(B.V,-1,1),k=A.f('O servidor baixa o arquivo "Pre\xe7os agropecu\xe1rios Semanal UF" da CONAB. Se a CONAB n\xe3o responder, envie o PrecosSemanalUF.txt baixado do portal.',s,s,s,s,A.h(r?13:12,B.r,B.f),s,s),j=A.f("Semanas mais recentes",s,s,s,s,A.h(12,B.o,B.f),s,s),i=y.p,h=A.a([],i)
for(r=t.c,x=0;x<3;++x){w={}
v=D.aiJ[x]
w.a=null
u=v.a
w.a=u
w=o?s:new C.b3W(w,t)
h.push(new C.Rr(v.b,r===u,w,s))}r=A.bk(B.a4,h,B.ap,8,8)
h=A.f("Na primeira importa\xe7\xe3o, use 26 para encher o gr\xe1fico.",s,s,s,s,A.h(12,B.q,B.f),s,s)
p=p?"Buscando\u2026":"Buscar da CONAB"
q=q==="upload"?"Enviando\u2026":"Enviar arquivo"
q=A.a([new A.j3(p,t.f,!0,B.tZ,s),new A.j3(q,t.r,!1,D.Bg,s)],i)
if(o)q.push(A.f("O arquivo tem cerca de 18 MB; pode levar um minuto.",s,s,s,s,A.h(12,B.q,B.f),s,s))
return A.M(s,A.u(A.a([D.aQZ,B.ai,k,B.R,j,B.Z,r,B.ai,h,B.aE,A.bk(B.a4,q,B.aK,10,10)],i),B.u,s,B.d,B.v),B.i,s,s,new A.K(B.n,s,l,m,s,s,B.t),s,s,s,s,new A.N(n,n,n,n),s,s,s)}}
C.Rr.prototype={
q(d){var x=this
return new A.au(x.e,new C.aZc(x,d),x.c,x.d,0.98,null)}}
C.afU.prototype={
q(d){var x,w,v,u,t=this,s=null,r=A.C(d,B.w,y.w).w.a.a<760?16:20,q=A.S(16),p=A.a5(B.V,-1,1),o=t.c.a,n=o[2],m=n?B.u8:B.dn
n=n?B.m:B.a_
x=y.p
o=A.a([A.f(o[4],s,s,s,s,A.h(15,B.J,B.j),s,s),B.am,A.f(o[1],s,s,s,s,A.h(13,B.q,B.f).df(1.4),s,s)],x)
w=t.d
v=w==null
if(!v||t.e!=null){u=A.a([B.F],x)
if(!v)u.push(new A.j3("Enviar arquivo",w,!0,D.Bg,s))
w=t.e
if(w!=null)u.push(new A.j3("Digitar o c\xf3digo",w,!0,s,s))
B.b.n(o,u)}return A.aW(s,s,A.M(s,A.B(A.a([new A.rh(!1,m,n,40,B.pj,s),B.aa,A.I(A.u(o,B.x,s,B.d,B.v),1)],x),B.x,s,B.d,B.e,s),B.i,s,s,new A.K(B.n,s,p,q,s,s,B.t),s,s,s,s,new A.N(r,r,r,r),s,s,s),!1,s,s,!1,s,!1,s,s,s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)}}
C.alS.prototype={
q(d){var x=null,w=this.c,v=w.c,u=A.C(d,B.w,y.w).w.a.a<760?16:20,t=A.S(16),s=A.a5(B.V,-1,1),r=C.q4(v),q=v===1?"cota\xe7\xe3o gravada":"cota\xe7\xf5es gravadas"
q=A.f(r+" "+q,x,x,x,x,A.h(15,B.J,B.j),x,x)
w=w.d
if(w>0){r=w===1?"linha recusada ficou":"linhas recusadas ficaram"
r=""+w+" "+r+" de fora; o pre\xe7o anterior continua valendo."
w=r}else w="Os pre\xe7os j\xe1 aparecem na tela de Mercado."
r=y.p
return A.aW(x,x,A.M(x,A.B(A.a([D.ax5,B.aa,A.I(A.u(A.a([q,B.am,A.f(w,x,x,x,x,A.h(13,B.q,B.f).df(1.4),x,x)],r),B.x,x,B.d,B.v),1)],r),B.x,x,B.d,B.e,x),B.i,x,x,new A.K(B.n,x,s,t,x,x,B.t),x,x,x,x,new A.N(u,u,u,u),x,x,x),!1,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)}}
C.Bg.prototype={
q(d){var x=null
return A.u(A.a([A.f(this.c,x,x,x,x,A.h(12,B.r,B.f),x,x),B.am,A.f(C.q4(this.d),x,x,x,x,A.h(22,B.J,this.e),x,x)],y.p),B.x,x,B.d,B.v)}}
C.akd.prototype={
q(b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=null,a8="Alteradas",a9="Recusadas",b0=A.C(b5,B.w,y.w).w.a.a<760,b1=this.c,b2=b1.x,b3=y.N,b4=A.E(b3,b3)
for(x=b1.y,w=x.length,v=0;u=x.length,v<u;x.length===w||(0,A.m)(x),++v){t=x[v]
b4.l(0,t.a,t.b)}b3=A.E(b3,b3)
for(v=0;v<x.length;x.length===u||(0,A.m)(x),++v){t=x[v]
b3.l(0,t.a,t.c)}w=A.a([],y.R)
for(u=b1.z,s=u.length,r=this.d,v=0;v<u.length;u.length===s||(0,A.m)(u),++v){q=u[v]
if(q.w===r)w.push(q)}p=b1.c
u=b0?16:20
s=A.S(16)
o=A.a5(B.V,-1,1)
n=p==null?a7:"Vale at\xe9 "+B.c.aL(B.l.j(A.j4(p)),2,"0")+":"+B.c.aL(B.l.j(A.mJ(p)),2,"0")
m=y.s
l=A.a([],m)
k=b1.e
if(k.length!==0)l.push(k)
k=b1.f
j=k===1?"semana":"semanas"
i=b1.r
i=i==null?"\u2014":A.m8(i)
b1=b1.w
b1=b1==null?"\u2014":A.m8(b1)
l.push(""+k+" "+j+", de "+i+" a "+b1)
l=B.b.an(l," \xb7 ")
b1=A.f(l,a7,a7,a7,a7,A.h(b0?13:12,B.r,B.f),a7,a7)
l=b2.d
k=b2.e
j=b2.c
i=j>0?B.a_:B.f
h=y.p
i=A.a([new C.Hu(2,"Conferir a pr\xe9via",n,a7),B.ai,b1,B.aE,A.bk(B.a4,A.a([new C.Bg("Novas",l,B.m,a7),new C.Bg(a8,k,B.j,a7),new C.Bg("Iguais",b2.f,B.f,a7),new C.Bg(a9,j,i,a7)],h),B.ap,12,32),B.aE,A.M(a7,a7,B.i,B.I,a7,a7,a7,1,a7,a7,a7,a7,a7,a7),B.R,A.f("Por produto",a7,a7,a7,a7,A.h(13,B.J,B.j),a7,a7),B.Z],h)
for(b1=A.ch(x,0,y.V),x=J.a2(b1.a),b1=b1.b,n=new A.c3(x,b1),g=y.d,f=y.k;n.p();){e=n.c
e=e>=0?new A.P(b1+e,x.gA()):A.a0(A.aZ())
t=e.b
d=A.a([],h)
if(e.a>0)d.push(A.M(a7,a7,B.i,B.I,a7,a7,a7,1,a7,a7,a7,a7,a7,a7))
e=A.a([new A.aD("wght",600)],g)
e=A.f(t.b+" \xb7 "+t.c,a7,a7,a7,a7,new A.G(!0,B.j,a7,"JaSans",a7,a7,13,B.o,a7,0,a7,a7,1.45,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,B.A,e,a7),a7,a7)
a0=t.r
a1=C.q4(a0)
a0=a0===1?"nova":"novas"
a2=t.w
a3=C.q4(a2)
a2=a2===1?"alterada":"alteradas"
a4=t.x
a5=C.q4(a4)
a4=a4===1?"igual":"iguais"
a4=B.b.an(A.a([""+t.d+" UF",a1+" "+a0,a3+" "+a2,a5+" "+a4],m)," \xb7 ")
a0=A.a([new A.bU(a4,a7,a7,B.a1,a7,a7,a7,a7,a7,a7,a7)],f)
a1=t.y
if(a1>0){a2=C.q4(a1)
a1=a1===1?"recusada":"recusadas"
a0.push(new A.bU(" \xb7 "+(a2+" "+a1),a7,a7,B.a1,a7,a7,a7,a7,a7,a7,D.aH6))}a1=A.a([new A.aD("wght",500)],g)
d.push(new A.ac(B.dE,new A.og(B.ch,16,2,B.aK,A.a([e,A.f6(new A.bU(a7,a0,a7,B.a1,a7,a7,a7,a7,a7,a7,a7),a7,a7,new A.G(!0,B.f,a7,"JaSans",a7,a7,12,B.r,a7,0,a7,a7,1.45,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,B.A,a1,a7),a7)],h),a7),a7))
B.b.n(i,d)}i.push(B.R)
i.push(A.M(a7,a7,B.i,B.I,a7,a7,a7,1,a7,a7,a7,a7,a7,a7))
i.push(B.R)
i.push(A.f("Linhas",a7,a7,a7,a7,A.h(13,B.J,B.j),a7,a7))
i.push(B.N)
b1=A.a([],h)
for(x=[new A.dq("rejected",a9,j),new A.dq("changed",a8,k),new A.dq("new","Novas",l)],v=0;v<3;++v){n={}
m=x[v]
n.a=null
a6=m.a
n.a=a6
b1.push(new C.Rr(m.b+" ("+C.q4(m.c)+")",r===a6,new C.bgU(n,this),a7))}i.push(A.bk(B.a4,b1,B.ap,8,8))
i.push(B.F)
if(w.length===0){A:{if("rejected"===r){b1="Nenhuma linha recusada."
break A}if("changed"===r){b1="Nenhuma cota\xe7\xe3o alterada."
break A}b1="Nenhuma cota\xe7\xe3o nova."
break A}i.push(A.f(b1,a7,a7,a7,a7,A.h(b0?13:12,B.r,B.f),a7,a7))}else{b0=A.a([],h)
for(b1=y.I,b1=A.ch(A.cX(w,0,A.dK(200,"count",y.S),b1),0,b1),x=J.a2(b1.a),b1=b1.b,r=new A.c3(x,b1);r.p();){n=r.c
n=n>=0?new A.P(b1+n,x.gA()):A.a0(A.aZ())
q=n.b
m=A.a([],h)
if(n.a>0)m.push(A.M(a7,a7,B.i,B.I,a7,a7,a7,1,a7,a7,a7,a7,a7,a7))
n=q.b
l=b4.h(0,n)
if(l==null)l=n
n=b3.h(0,n)
m.push(new C.amb(q,l,n==null?"":n,a7))
B.b.n(b0,m)}b1=w.length
if(b1>200)B.b.n(b0,A.a([B.N,A.f("Mostrando as primeiras 200 de "+C.q4(b1)+".",a7,a7,a7,a7,A.h(12,B.q,B.f),a7,a7)],h))
B.b.n(i,b0)}return A.M(a7,A.u(i,B.u,a7,B.d,B.v),B.i,a7,a7,new A.K(B.n,a7,o,s,a7,a7,B.t),a7,a7,a7,a7,new A.N(u,u,u,u),a7,a7,a7)}}
C.amb.prototype={
q(d){var x,w,v,u,t=null,s=this.c,r=s.r,q=s.w==="rejected",p=s.e,o=p==null?"\u2014":A.hF(p,!1)
p=A.a([this.d],y.s)
x=s.c
if(x!=null)p.push(x)
x=A.m8(s.d)
p.push("semana de "+x)
p=A.f(B.b.an(p," \xb7 "),t,t,t,t,A.h(13,B.r,B.j),t,t)
x=this.e
x=x.length===0?o:o+" "+x
w=y.p
x=A.a([A.f(x,t,t,t,t,A.h(13,B.J,B.j),t,t)],w)
v=s.f
if(v!=null)x.push(A.f("antes "+A.hF(v,!1),t,t,t,t,A.h(12,B.q,B.f),t,t))
if(r!=null){v=A.x_(r)
if(q||r===0)u=B.f
else u=r>0?B.m:B.a_
x.push(A.f(v,t,t,t,t,A.h(12,B.o,u),t,t))}if(q)x.push(A.f(C.c94(s.x),t,t,t,t,A.h(12,B.o,B.a_),t,t))
return new A.ac(B.dE,A.bk(B.ch,A.a([p,A.bk(B.a4,x,B.aK,0,10)],w),B.aK,2,16),t)}}
C.ae1.prototype={
q(d){var x,w,v,u,t,s=null,r=A.C(d,B.w,y.w).w.a.a<760,q=this.c.x,p=q.d+q.e,o=q.c
q=r?16:20
x=A.S(16)
w=A.a5(B.V,-1,1)
if(p===0)v="Nada novo nesta pr\xe9via: todas as cota\xe7\xf5es v\xe1lidas j\xe1 est\xe3o gravadas."
else if(o>0)v=o===1?"A linha recusada n\xe3o \xe9 gravada; nela, o pre\xe7o anterior continua valendo.":"As "+o+" recusadas n\xe3o s\xe3o gravadas; nelas, o pre\xe7o anterior continua valendo."
else v="O servidor grava as mesmas linhas desta pr\xe9via e confere as regras de novo."
u=y.p
v=A.a([D.aR_,B.ai,A.f(v,s,s,s,s,A.h(r?13:12,B.r,B.f),s,s)],u)
if(p>0){if(this.d)r="Gravando\u2026"
else{r=C.q4(p)
t=p===1?"cota\xe7\xe3o":"cota\xe7\xf5es"
t="Gravar "+(r+" "+t)
r=t}B.b.n(v,A.a([B.R,new A.aK(B.B,s,s,new A.j3(r,this.e,!0,D.a7k,s),s)],u))}return A.M(s,A.u(v,B.u,s,B.d,B.v),B.i,s,s,new A.K(B.n,s,w,x,s,s,B.t),s,s,s,s,new A.N(q,q,q,q),s,s,s)}}
C.ame.prototype={
eb(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=A.C(d,B.w,y.w).w.a.a<760,m=e.L($.bGp(),y.M),l=n?16:20,k=A.S(16),j=A.a5(B.V,-1,1),i=A.aW(o,o,A.f("Hist\xf3rico",o,o,o,o,A.h(16,B.J,B.j),o,o),!1,o,o,!1,o,!1,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),h=A.f("\xdaltimas importa\xe7\xf5es da CONAB e coletas autom\xe1ticas do d\xf3lar.",o,o,o,o,A.h(n?13:12,B.r,B.f),o,o)
A:{x=m instanceof A.iM
w=o
if(x){w=m.b.a
v=w
u=J.dB(v)}else u=!1
if(u){u=A.f("Nenhuma importa\xe7\xe3o ainda.",o,o,o,o,A.h(n?13:12,B.r,B.f),o,o)
n=u
break A}if(x){n=y.p
u=A.a([],n)
for(t=A.ch(w,0,y.C),s=J.a2(t.a),t=t.b,r=new A.c3(s,t);r.p();){q=r.c
q=q>=0?new A.P(t+q,s.gA()):A.a0(A.aZ())
p=A.a([],n)
if(q.a>0)p.push(A.M(o,o,B.i,B.I,o,o,o,1,o,o,o,o,o,o))
p.push(new C.amd(q.b,o))
B.b.n(u,p)}n=A.u(u,B.u,o,B.d,B.v)
break A}if(m instanceof A.iN){u=A.f("N\xe3o deu para carregar o hist\xf3rico agora.",o,o,o,o,A.h(n?13:12,B.r,B.f),o,o)
n=u
break A}n=B.wa
break A}return A.M(o,A.u(A.a([i,B.ai,h,B.F,n],y.p),B.u,o,B.d,B.v),B.i,o,o,new A.K(B.n,o,j,k,o,o,B.t),o,o,o,o,new A.N(l,l,l,l),o,o,o)}}
C.amd.prototype={
q(d){var x,w,v,u,t=null,s=this.c,r=s.b,q=r==="failed"||r==="rejected"
A:{if("ok"===r||"success"===r){r="Conclu\xedda"
break A}if("partial"===r){r="Parcial"
break A}if("failed"===r){r="Falhou"
break A}if("rejected"===r){r="Recusada"
break A}if("running"===r){r="Em andamento"
break A}break A}x=s.c
x=x==null?"\u2014":A.bvC(x)
if(s.a==="market-bcb")w="D\xf3lar (autom\xe1tico)"
else w="CONAB"+(s.w?" \xb7 por voc\xea":"")
v=y.s
w=A.f(B.b.an(A.a([x,w],v)," \xb7 "),t,t,t,t,A.h(13,B.r,B.j),t,t)
x=s.e
u=C.q4(x)
x=x===1?"gravada":"gravadas"
v=A.a([r,u+" "+x],v)
s=s.f
if(s>0){r=C.q4(s)
s=s===1?"recusada":"recusadas"
v.push(r+" "+s)}s=B.b.an(v," \xb7 ")
return new A.ac(B.dE,A.bk(B.ch,A.a([w,A.f(s,t,t,t,t,A.h(12,B.r,q?B.a_:B.f),t,t)],y.p),B.aK,2,16),t)}}
C.TO.prototype={
q(d){return new A.au(this.e,new C.bdS(this,d),this.c,null,0.98,null)}}
C.Mo.prototype={
Z(){var x=$.af()
return new C.Tu(new A.ak(B.K,x),new A.ak(B.K,x),B.aF)}}
C.Tu.prototype={
aA(){var x,w,v,u=this
u.aP()
x=new A.bd(Date.now(),0,!1)
w=A.cr(A.bq(x),A.b1(x),A.bh(x),0,0,0,0)
u.z=w
w=A.m8(w)
v=$.af()
u.Q!==$&&A.br()
u.Q=new A.ak(new A.bp(w,B.an,B.a9),v)},
m(){var x,w=this,v=w.Q
v===$&&A.d()
x=v.O$=$.af()
v.G$=0
v=w.as
v.O$=x
v.G$=0
v=w.at
v.O$=x
v.G$=0
w.ar()},
aCT(d){var x,w,v=J.aw(d)
if(v.gaa(d))return null
for(x=v.ga3(d);x.p();){w=x.gA()
if(w.a===this.w)return w}return v.gV(d)},
aA0(d){var x,w,v,u=B.c.H(d)
u=A.bz(u,"R$","")
u=A.bz(u,"\xa0","")
x=A.bz(u," ","")
if(x.length===0)return null
if(B.c.t(x,",")){u=A.bz(x,".","")
w=A.bz(u,",",".")}else w=x
v=A.d1(w)
return v!=null&&v>0?v:null},
azZ(d){var x,w,v,u,t=A.b_("^(\\d{2})/(\\d{2})/(\\d{4})$",!0,!1),s=B.c.H(d),r=t.eI(s)
if(r!=null){t=r.b
x=t[1]
x.toString
w=A.fT(x,null)
x=t[2]
x.toString
v=A.fT(x,null)
t=t[3]
t.toString
u=A.fT(t,null)
if(w!=null&&v!=null&&u!=null)return A.cr(u,v,w,0,0,0,0)}return A.cs(s)},
E9(d){return this.ari(d)},
ari(a3){var x=0,w=A.y(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$E9=A.z(function(a4,a5){if(a4===1){t.push(a5)
x=u}for(;;)switch(x){case 0:if(r.ax!=null){x=1
break}h=y.N
g=A.E(h,h)
f=r.x
if(f==null)f=a3.a==="cafe_arabica"?"MG":null
q=f
h=a3.d
if(h)e=q==null||q.length===0
else e=!1
if(e)g.l(0,"state","Escolha a UF.")
e=r.Q
e===$&&A.d()
d=r.azZ(e.a.a)
if(d==null){e=r.z
e===$&&A.d()
d=e}p=d
o=r.aA0(r.as.a.a)
if(o==null)g.l(0,"price","Informe um valor maior que zero.")
e=r.y
if(e!=null&&B.b.t(a3.r,e)){e=r.y
e.toString
a0=e}else{e=a3.r
a0=e.length!==0?B.b.gV(e):a3.c}n=a0
m=B.c.H(r.at.a.a)
if(J.bV(m)<3)g.l(0,"source","Informe a fonte (m\xednimo 3 caracteres).")
else if(J.bV(m)>200)g.l(0,"source","A fonte pode ter no m\xe1ximo 200 caracteres.")
if(g.a!==0){r.v(new C.bbQ(r,g))
x=1
break}l=r.gY().X($.tD(),y.t)
if(l==null){x=1
break}r.v(new C.bbR(r))
u=4
h=h?q:null
e=o
e.toString
x=7
return A.n(l.aPy(e,a3.a,m,h,n,p),$async$E9)
case 7:k=a5
if(r.c==null){s=[1]
x=5
break}r.v(new C.bbS(r,k))
s.push(6)
x=5
break
case 4:u=3
a2=t.pop()
j=A.a4(a2)
if(r.c==null){s=[1]
x=5
break}i=C.bvR(j)
r.v(new C.bbT(r,i))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.v(new C.bbU(r))
x=s.pop()
break
case 6:case 1:return A.w(v,w)
case 2:return A.v(t.at(-1),w)}})
return A.x($async$E9,w)},
EK(){var x=0,w=A.y(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$EK=A.z(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k=r.gY()
j=k.X($.tD(),y.t)
i=r.ay
if(j==null||i==null||r.ax!=null){x=1
break}r.v(new C.bbM(r))
u=4
x=7
return A.n(j.aPv(i.a),$async$EK)
case 7:q=e
if(r.c==null){s=[1]
x=5
break}r.v(new C.bbN(r,q))
k.b0($.bzq())
k.b0($.Is())
k.b0($.bzs())
s.push(6)
x=5
break
case 4:u=3
h=t.pop()
p=A.a4(h)
k={}
if(r.c==null){s=[1]
x=5
break}o=C.bvR(p)
k.a=null
if(p instanceof A.aU){m=p.c
if(m==null)l=null
else{m=m.h(0,"reason")
l=m==null?null:J.aR(m)}k.a=l}r.v(new C.bbO(k,r,o))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.v(new C.bbP(r))
x=s.pop()
break
case 6:case 1:return A.w(v,w)
case 2:return A.v(t.at(-1),w)}})
return A.x($async$EK,w)},
axr(){var x=this.c
x.toString
return A.fw(x,new A.mD(new C.bbL(this),!1,null),null,"Verifica\xe7\xe3o em duas etapas")},
q(d){var x,w,v,u=this,t=null,s=A.C(d,B.w,y.w).w,r=y.p
s=A.a([E.bzO(u.gY().L($.bzr(),y.v),new C.bc6(u,new A.d9(s.a.a<760)),new C.bc7(u),new C.bc8())],r)
x=u.CW
if(x!=null){x=x.a
w=x[3]
v=x[1]
B.b.n(s,A.a([B.R,new C.AT(w,v,x[2]?u.ga1n():t,t,t)],r))}x=u.ch
if(x!=null)B.b.n(s,A.a([B.R,new C.ai3(x,t)],r))
x=u.ay
if(x!=null)B.b.n(s,A.a([B.R,new C.ai2(x,u.ax==="confirm",u.gaxs(),new C.bc9(u),t)],r))
s.push(B.R)
s.push(D.aPW)
return A.u(s,B.u,t,B.d,B.e)}}
C.ai2.prototype={
aDR(d){var x
A:{if("new"===d){x="Nova cota\xe7\xe3o"
break A}if("changed"===d){x="Altera cota\xe7\xe3o atual"
break A}if("same"===d){x="Mesmo valor j\xe1 gravado"
break A}x=d
break A}return x},
q(d){var x,w,v,u,t,s,r,q=this,p=null,o=A.C(d,B.w,y.w).w.a.a<760,n=q.c,m=n.ay,l=n.y,k=n.e,j=n.r,i=B.c.aL(B.l.j(A.bh(j)),2,"0")
j=B.c.aL(B.l.j(A.b1(j)),2,"0")
x=o?16:20
w=A.S(16)
v=A.a5(D.a14,-1,1)
u=A.I(A.f("2. Conferir e publicar",p,p,p,p,A.h(15,B.J,B.j),p,p),1)
t=A.S(999)
s=y.p
t=A.B(A.a([u,A.M(p,A.f(q.aDR(n.Q),p,p,p,p,A.h(12,B.o,B.m),p,p),B.i,p,p,new A.K(B.ak,p,p,t,p,p,B.t),p,p,p,p,B.no,p,p,p)],s),B.p,p,B.d,B.e,p)
u=n.f
r=n.d
u=u!=null?r+" ("+u+")":r
u=A.f(u,p,p,p,p,A.h(16,B.J,B.j),p,p)
r=A.f(A.hF(n.w,!1),p,p,p,p,A.h(24,B.J,B.j),p,p)
r=A.a([r,new A.ac(D.zS,A.f(k,p,p,p,p,A.h(o?13:12,B.r,B.f),p,p),p)],s)
if(m!=null)r.push(new A.ac(D.zS,A.f(A.x_(m)+" vs semana anterior",p,p,p,p,A.h(13,B.o,A.arr(m)),p,p),p))
u=A.a([t,B.L,u,B.ai,A.bk(B.a4,r,B.k5,4,8)],s)
if(l!==k){t=A.hF(n.x,!1)
B.b.n(u,A.a([B.ai,A.f("Informado: "+t+" ("+l+") \u2192 convertido para "+k,p,p,p,p,A.h(o?15:14,B.q,B.f),p,p)],s))}l=n.as
if(l!=null){l=A.hF(l,!1)
B.b.n(u,A.a([B.ai,A.f("Valor atual nesta semana: "+l+" "+k,p,p,p,p,A.h(o?15:14,B.q,B.f),p,p)],s))}l=n.at
if(l!=null&&n.ax!=null){t=n.ax
t.toString
t=A.m8(t)
l=A.hF(l,!1)
B.b.n(u,A.a([B.ai,A.f("Semana anterior ("+t+"): "+l+" "+k,p,p,p,p,A.h(o?15:14,B.q,B.f),p,p)],s))}u.push(B.F)
o=A.S(10)
l=A.a5(B.I,-1,1)
u.push(A.M(p,A.u(A.a([A.f("Rodap\xe9 que aparece no card do Mercado:",p,p,p,p,A.h(11,B.o,B.f),p,p),B.am,A.f("Fonte: "+n.z+" \xb7 lan\xe7ado pela equipe JA \xb7 semana de "+(i+"/"+j),p,p,p,p,A.h(12.5,B.r,B.j),p,p)],s),B.x,p,B.d,B.e),B.i,p,p,new A.K(B.n,p,l,o,p,p,B.t),p,p,p,p,B.dU,p,p,p))
u.push(B.R)
o=q.d
n=o?"Publicando\u2026":"Confirmar e publicar"
l=o?p:q.e
o=o?p:q.f
u.push(A.bk(B.a4,A.a([new A.ah(n,l,B.ab,p,!1,p),new A.ah("Cancelar",o,B.af,p,!1,p)],s),B.ap,8,10))
return A.M(p,A.u(u,B.u,p,B.d,B.e),B.i,p,p,new A.K(D.a0_,p,v,w,p,p,B.t),p,p,p,p,new A.N(x,x,x,x),p,p,p)}}
C.ai3.prototype={
q(d){var x,w,v=null,u=A.C(d,B.w,y.w).w.a.a<760,t=u?14:18,s=A.S(14),r=A.a5(D.a1s,-1,1),q=A.f("Cota\xe7\xe3o manual publicada no Mercado",v,v,v,v,A.h(14.5,B.J,B.j),v,v),p=this.c,o=A.hF(p.f,!1),n=p.d
n=n!=null?" \xb7 "+n:""
x=A.m8(p.e)
w=y.p
return A.M(v,A.B(A.a([D.a8M,B.aj,A.I(A.u(A.a([q,B.am,A.f(o+n+" \xb7 semana de "+x+" \xb7 Fonte: "+p.r,v,v,v,v,A.h(u?13:12,B.r,B.f),v,v)],w),B.x,v,B.d,B.e),1)],w),B.x,v,B.d,B.e,v),B.i,v,v,new A.K(B.ak,v,r,s,v,v,B.t),v,v,v,v,new A.N(t,t,t,t),v,v,v)}}
C.AT.prototype={
q(d){var x,w,v=this,u=null,t=A.C(d,B.w,y.w).w.a.a<760,s=t?14:18,r=A.S(14),q=A.a5(D.a0e,-1,1),p=A.f(v.c,u,u,u,u,A.h(14.5,B.J,B.a_),u,u),o=y.p
p=A.a([p,B.ai,A.f(v.d,u,u,u,u,A.h(t?16:14,B.q,B.j),u,u)],o)
t=v.e
x=t==null
if(!x||v.f!=null){w=A.a([],o)
if(!x)w.push(new A.ah("Digitar c\xf3digo agora",t,B.af,u,!1,u))
t=v.f
if(t!=null)w.push(new A.ah("Tentar novamente",t,B.af,u,!1,u))
B.b.n(p,A.a([B.F,A.bk(B.a4,w,B.ap,8,10)],o))}return A.M(u,A.u(p,B.x,u,B.d,B.e),B.i,u,u,new A.K(D.a1y,u,q,r,u,u,B.t),u,u,u,u,new A.N(s,s,s,s),u,u,u)}}
C.ai0.prototype={
eb(d,e){var x,w,v=null,u=A.C(d,B.w,y.w).w.a.a<760,t=new A.d9(u),s=e.L($.bzq(),y.g)
u=u?16:20
x=A.S(16)
w=A.a5(B.V,-1,1)
return A.M(v,A.u(A.a([A.f("Hist\xf3rico de lan\xe7amentos manuais",v,v,v,v,A.h(15,B.J,B.j),v,v),B.F,E.bzO(s,new C.bbj(t),new C.bbk(t),new C.bbl())],y.p),B.u,v,B.d,B.e),B.i,v,v,new A.K(B.n,v,w,x,v,v,B.t),v,v,v,v,new A.N(u,u,u,u),v,v,v)}}
C.ai1.prototype={
q(d){var x,w,v,u,t,s=null,r=A.C(d,B.w,y.w).w,q=this.c,p=q.z
if(p.length!==0)x=q.Q?p+" (voc\xea)":p
else x=q.Q?"Voc\xea":"Equipe JA"
p=q.x
w=p!=null?A.bvC(p):""
p=q.b
p=A.bPz(A.Y8(p),p)
v=q.c
v=v!=null?" ("+v+")":""
v=A.f(p+v,s,s,s,s,A.h(14,B.J,B.j),s,s)
p=A.f(A.hF(q.e,!1),s,s,s,s,A.h(14,B.J,B.m),s,s)
u=A.m8(q.d)
t=y.p
u=A.bk(B.a4,A.a([v,p,A.f("semana de "+u,s,s,s,s,A.h(r.a.a<760?13:12,B.r,B.f),s,s)],t),B.aK,2,8)
q=A.f("Fonte: "+q.w,s,s,s,s,A.h(12.5,B.r,B.f),s,s)
r="Lan\xe7ado por "+x
if(w.length!==0)r=r+" em "+w
return A.u(A.a([u,B.am,q,A.f(r,s,s,s,s,A.h(12,B.q,B.f),s,s)],t),B.x,s,B.d,B.e)}}
var z=a.updateTypes(["R<~>()","R<Dk>()","~()","R<Dl>()","R<r<nB>>()","R<r<mB>>()","R<DG>()","R<DF>()","R<r<lE>>()","Fi?(aA)","R<r<nB>>(aA)","R<r<mB>>(aA)","R<r<lE>>(aA)","AT(J,cE)","jr(r<mB>)","e(r<lE>)"])
C.bvS.prototype={
$5$expired$needsMfa$offerUpload(d,e,f,g,h){return new A.UT([f,e,g,h,d])},
$2(d,e){return this.$5$expired$needsMfa$offerUpload(d,e,!1,!1,!1)},
$3$offerUpload(d,e,f){return this.$5$expired$needsMfa$offerUpload(d,e,!1,!1,f)},
$3$expired(d,e,f){return this.$5$expired$needsMfa$offerUpload(d,e,f,!1,!1)},
$3$needsMfa(d,e,f){return this.$5$expired$needsMfa$offerUpload(d,e,!1,f,!1)},
$S:1095}
C.aRg.prototype={
$0(){var x=0,w=A.y(y.T),v,u=this,t,s,r,q
var $async$$0=A.z(function(d,e){if(d===1)return A.v(e,w)
for(;;)switch(x){case 0:t=u.a
s=t.a.ax
s===$&&A.d()
r=C
q=t
x=3
return A.n(s.Bg("market-import",A.ad(["source","conab","weeks",u.b],y.N,y.F)),$async$$0)
case 3:v=r.bIX(q.yY(e.a))
x=1
break
case 1:return A.w(v,w)}})
return A.x($async$$0,w)},
$S:z+1}
C.aRh.prototype={
$0(){var x=0,w=A.y(y.T),v,u=this,t,s,r,q
var $async$$0=A.z(function(d,e){if(d===1)return A.v(e,w)
for(;;)switch(x){case 0:t=u.a
s=t.a.ax
s===$&&A.d()
r=C
q=t
x=3
return A.n(s.aO9("market-import",u.b,D.arS,A.ad(["weeks",""+u.c],y.N,y.z)),$async$$0)
case 3:v=r.bIX(q.yY(e.a))
x=1
break
case 1:return A.w(v,w)}})
return A.x($async$$0,w)},
$S:z+1}
C.aRb.prototype={
$0(){var x=0,w=A.y(y.U),v,u=this,t,s,r
var $async$$0=A.z(function(d,e){if(d===1)return A.v(e,w)
for(;;)switch(x){case 0:t=u.a
s=y.z
r=t
x=3
return A.n(t.a.ca("api").cn("market_import_confirm",A.ad(["p_preview_id",u.b],y.N,s),s),$async$$0)
case 3:s=r.yY(e)
t=s.h(0,"status")
A.c(t==null?"":t)
C.q1(s.h(0,"rows_in"))
v=new C.Dl(C.q1(s.h(0,"rows_written")),C.q1(s.h(0,"rows_rejected")))
x=1
break
case 1:return A.w(v,w)}})
return A.x($async$$0,w)},
$S:z+3}
C.aRi.prototype={
$0(){var x=0,w=A.y(y.Y),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$$0=A.z(function(d,e){if(d===1)return A.v(e,w)
for(;;)switch(x){case 0:j=y.z
x=3
return A.n(u.a.a.ca("api").cn("market_import_runs",A.ad(["p_limit",u.b],y.N,j),j),$async$$0)
case 3:i=e
j=A.a([],y.x)
for(t=A.bQ(i),s=t.length,r=0;r<t.length;t.length===s||(0,A.m)(t),++r){q=t[r]
p=q.h(0,"collector")
p=A.c(p==null?"":p)
o=q.h(0,"status")
o=A.c(o==null?"":o)
n=q.h(0,"started_at")
n=n==null?null:A.cs(A.c(n))
n=n==null?null:n.fI()
m=C.fn(q.h(0,"rows_in"))
if(m!=null)B.h.am(m)
m=C.fn(q.h(0,"rows_written"))
m=m==null?null:B.h.am(m)
if(m==null)m=0
l=C.fn(q.h(0,"rows_rejected"))
l=l==null?null:B.h.am(l)
if(l==null)l=0
k=q.h(0,"source_ref")
A.c(k==null?"":k)
j.push(new C.nB(p,o,n,m,l,J.i(q.h(0,"by_me"),!0)))}v=j
x=1
break
case 1:return A.w(v,w)}})
return A.x($async$$0,w)},
$S:z+4}
C.aRe.prototype={
$0(){var x=0,w=A.y(y.B),v,u=this,t,s,r,q,p
var $async$$0=A.z(function(d,e){if(d===1)return A.v(e,w)
for(;;)switch(x){case 0:x=3
return A.n(u.a.a.ca("api").Cb("market_manual_options",y.z),$async$$0)
case 3:q=e
p=A.a([],y.K)
for(t=A.bQ(q),s=t.length,r=0;r<t.length;t.length===s||(0,A.m)(t),++r)p.push(C.bYu(t[r]))
v=p
x=1
break
case 1:return A.w(v,w)}})
return A.x($async$$0,w)},
$S:z+5}
C.aRf.prototype={
$0(){var x=0,w=A.y(y.u),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$$0=A.z(function(d,e){if(d===1)return A.v(e,w)
for(;;)switch(x){case 0:i=u.a
h=u.d
g=y.z
f=i
x=3
return A.n(i.a.ca("api").cn("market_manual_preview",A.ad(["p_product_key",u.b,"p_state",u.c,"p_week",B.c.aL(B.l.j(A.bq(h)),4,"0")+"-"+B.c.aL(B.l.j(A.b1(h)),2,"0")+"-"+B.c.aL(B.l.j(A.bh(h)),2,"0"),"p_price",u.e,"p_unit",u.f,"p_source",u.r],y.N,g),g),$async$$0)
case 3:g=f.yY(e)
h=g.h(0,"preview_id")
i=A.c(h==null?"":h)
h=g.h(0,"expires_at")
h=h==null?null:A.cs(A.c(h))
if(h!=null)h.fI()
h=g.h(0,"product_key")
A.c(h==null?"":h)
h=g.h(0,"name")
h=A.c(h==null?"":h)
t=g.h(0,"unit")
t=A.c(t==null?"":t)
s=g.h(0,"state")==null||A.c(g.h(0,"state")).length===0?null:A.c(g.h(0,"state"))
r=g.h(0,"reference_week")
r=r==null?null:A.cs(A.c(r))
if(r==null)r=A.cr(1970,1,1,0,0,0,0)
q=C.fn(g.h(0,"price"))
if(q==null)q=0
p=C.fn(g.h(0,"price_input"))
if(p==null){p=C.fn(g.h(0,"price"))
if(p==null)p=0}o=g.h(0,"unit_input")
if(o==null)o=g.h(0,"unit")
o=A.c(o==null?"":o)
n=g.h(0,"source_text")
n=A.c(n==null?"":n)
m=g.h(0,"status")
m=A.c(m==null?"new":m)
l=C.fn(g.h(0,"current_price"))
k=C.fn(g.h(0,"previous_price"))
j=g.h(0,"previous_week")
j=j==null?null:A.cs(A.c(j))
v=new C.DG(i,h,t,s,r,q,p,o,n,m,l,k,j,C.fn(g.h(0,"change_pct")))
x=1
break
case 1:return A.w(v,w)}})
return A.x($async$$0,w)},
$S:z+6}
C.aRc.prototype={
$0(){var x=0,w=A.y(y.A),v,u=this,t,s,r,q,p
var $async$$0=A.z(function(d,e){if(d===1)return A.v(e,w)
for(;;)switch(x){case 0:r=u.a
q=y.z
p=r
x=3
return A.n(r.a.ca("api").cn("market_manual_confirm",A.ad(["p_preview_id",u.b],y.N,q),q),$async$$0)
case 3:q=p.yY(e)
C.q1(q.h(0,"run_id"))
r=q.h(0,"status")
A.c(r==null?"":r)
r=q.h(0,"product_key")
A.c(r==null?"":r)
r=q.h(0,"state")==null||A.c(q.h(0,"state")).length===0?null:A.c(q.h(0,"state"))
t=q.h(0,"reference_week")
t=t==null?null:A.cs(A.c(t))
if(t==null)t=A.cr(1970,1,1,0,0,0,0)
s=C.fn(q.h(0,"price"))
if(s==null)s=0
q=q.h(0,"source_text")
v=new C.DF(r,t,s,A.c(q==null?"":q))
x=1
break
case 1:return A.w(v,w)}})
return A.x($async$$0,w)},
$S:z+7}
C.aRd.prototype={
$0(){var x=0,w=A.y(y.D),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$$0=A.z(function(d,e){if(d===1)return A.v(e,w)
for(;;)switch(x){case 0:i=y.z
x=3
return A.n(u.a.a.ca("api").cn("market_manual_entries",A.ad(["p_limit",u.b],y.N,i),i),$async$$0)
case 3:h=e
i=A.a([],y.L)
for(t=A.bQ(h),s=t.length,r=0;r<t.length;t.length===s||(0,A.m)(t),++r){q=t[r]
p=q.h(0,"entry_id")
A.c(p==null?"":p)
p=q.h(0,"product_key")
p=A.c(p==null?"":p)
o=q.h(0,"state")==null||A.c(q.h(0,"state")).length===0?null:A.c(q.h(0,"state"))
n=q.h(0,"reference_week")
n=n==null?null:A.cs(A.c(n))
if(n==null)n=A.cr(1970,1,1,0,0,0,0)
m=C.fn(q.h(0,"price"))
if(m==null)m=0
if(C.fn(q.h(0,"price_input"))==null)C.fn(q.h(0,"price"))
l=q.h(0,"unit_input")
A.c(l==null?"":l)
l=q.h(0,"source_text")
l=A.c(l==null?"":l)
k=q.h(0,"confirmed_at")
k=k==null?null:A.cs(A.c(k))
k=k==null?null:k.fI()
j=C.fn(q.h(0,"run_id"))
if(j!=null)B.h.am(j)
j=q.h(0,"entered_by_name")
i.push(new C.lE(p,o,n,m,l,k,A.c(j==null?"":j),J.i(q.h(0,"by_me"),!0)))}v=i
x=1
break
case 1:return A.w(v,w)}})
return A.x($async$$0,w)},
$S:z+8}
C.bwS.prototype={
$1(d){var x=d.L($.bL(),y.q)
return x instanceof A.iC?new C.Fi(x.a):null},
$S:z+9}
C.bwT.prototype={
$1(d){return this.adO(d)},
adO(d){var x=0,w=A.y(y.Y),v,u
var $async$$1=A.z(function(e,f){if(e===1)return A.v(f,w)
for(;;)switch(x){case 0:u=d.L($.tD(),y.t)
if(u==null){v=D.alf
x=1
break}v=u.aTu()
x=1
break
case 1:return A.w(v,w)}})
return A.x($async$$1,w)},
$S:z+10}
C.bwP.prototype={
$1(d){return this.adM(d)},
adM(d){var x=0,w=A.y(y.B),v,u
var $async$$1=A.z(function(e,f){if(e===1)return A.v(f,w)
for(;;)switch(x){case 0:u=d.L($.tD(),y.t)
if(u==null){v=D.alh
x=1
break}v=u.aPx()
x=1
break
case 1:return A.w(v,w)}})
return A.x($async$$1,w)},
$S:z+11}
C.bwO.prototype={
$1(d){return this.adL(d)},
adL(d){var x=0,w=A.y(y.D),v,u
var $async$$1=A.z(function(e,f){if(e===1)return A.v(f,w)
for(;;)switch(x){case 0:u=d.L($.tD(),y.t)
if(u==null){v=D.alg
x=1
break}v=u.aPw()
x=1
break
case 1:return A.w(v,w)}})
return A.x($async$$1,w)},
$S:z+12}
C.bxr.prototype={
$0(){var x=0,w=A.y(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$$0=A.z(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.a.files
r=p==null?null:p.item(0)
if(r==null){p=s.b
if((p.a.a&30)===0)p.dV(null)
x=1
break}if(r.size>s.c){p=s.b
if((p.a.a&30)===0){o=r.name
p.dV(new A.B4(new Uint8Array(0),o,!0))}x=1
break}x=7
return A.n(A.ig(r.arrayBuffer(),y.a),$async$$0)
case 7:q=e
p=s.b
if((p.a.a&30)===0){o=r.name
p.dV(new A.B4(B.pa.rV(q,0,null),o,!1))}u=2
x=6
break
case 4:u=3
m=t.pop()
p=s.b
if((p.a.a&30)===0)p.dV(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.w(v,w)
case 2:return A.v(t.at(-1),w)}})
return A.x($async$$0,w)},
$S:3}
C.bxp.prototype={
$1(d){this.a.$0()},
$S:103}
C.bxq.prototype={
$0(){return null},
$S:24}
C.bbt.prototype={
$0(){var x=this.a
x.y=this.b
x.as=null},
$S:0}
C.bbu.prototype={
$0(){var x=this.a,w=this.b
x.as=w
if(w.a[0])x.z=null},
$S:0}
C.bbv.prototype={
$0(){return this.a.y=null},
$S:0}
C.bbw.prototype={
$0(){var x=this.a,w=this.b
x.z=w
x.Q=null
w=w.x
if(w.c>0)w="rejected"
else w=w.e>0?"changed":"new"
x.at=w},
$S:0}
C.bbs.prototype={
$0(){var x=0,w=A.y(y.H),v,u=this,t,s,r
var $async$$0=A.z(function(d,e){if(d===1)return A.v(e,w)
for(;;)switch(x){case 0:s=u.a
r=s.gY().X($.tD(),y.t)
if(r==null){x=1
break}x=3
return A.n(r.aRW(s.x),$async$$0)
case 3:t=e
if(s.c!=null)s.a4i(t)
case 1:return A.w(v,w)}})
return A.x($async$$0,w)},
$S:3}
C.bbx.prototype={
$0(){return this.a.as=new A.UT([!1,"O limite \xe9 de 25 MB.",!1,!1,"Arquivo grande demais"])},
$S:0}
C.bby.prototype={
$0(){var x=0,w=A.y(y.H),v,u=this,t,s,r
var $async$$0=A.z(function(d,e){if(d===1)return A.v(e,w)
for(;;)switch(x){case 0:s=u.a
r=s.gY().X($.tD(),y.t)
if(r==null){x=1
break}x=3
return A.n(r.aRX(u.b.a,s.x),$async$$0)
case 3:t=e
if(s.c!=null)s.a4i(t)
case 1:return A.w(v,w)}})
return A.x($async$$0,w)},
$S:3}
C.bbr.prototype={
$0(){var x=0,w=A.y(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.z(function(d,e){if(d===1)return A.v(e,w)
for(;;)switch(x){case 0:s=u.a
r=s.gY()
q=r.X($.tD(),y.t)
p=s.z
if(q==null||p==null){x=1
break}x=3
return A.n(q.aIb(p.a),$async$$0)
case 3:t=e
if(s.c==null){x=1
break}s.v(new C.bbq(s,t))
r.b0($.bGp())
r.b0($.bzs())
r.b0($.Is())
case 1:return A.w(v,w)}})
return A.x($async$$0,w)},
$S:3}
C.bbq.prototype={
$0(){var x=this.a
x.Q=this.b
x.z=null},
$S:0}
C.bbp.prototype={
$0(){var x=this.a
return x.v(new C.bbo(x))},
$S:0}
C.bbo.prototype={
$0(){return this.a.as=null},
$S:0}
C.bbD.prototype={
$0(){return A.ck(this.a).bI("/mercado",null)},
$S:0}
C.bbE.prototype={
$0(){var x=this.a
return x.v(new C.bbC(x))},
$S:0}
C.bbC.prototype={
$0(){return this.a.w="conab"},
$S:0}
C.bbF.prototype={
$0(){var x=this.a
return x.v(new C.bbB(x))},
$S:0}
C.bbB.prototype={
$0(){return this.a.w="manual"},
$S:0}
C.bbG.prototype={
$1(d){var x=this.a
return x.v(new C.bbA(x,d))},
$S:22}
C.bbA.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.bbH.prototype={
$1(d){var x=this.a
return x.v(new C.bbz(x,d))},
$S:2}
C.bbz.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.b3W.prototype={
$0(){return this.b.e.$1(this.a.a)},
$S:0}
C.aZc.prototype={
$3(d,e,f){var x,w,v,u,t,s=null,r=this.b,q=y.w,p=A.C(r,B.P,q).w.ax?B.E:B.a8
r=A.C(r,B.w,q).w.a.a<760?40:36
q=this.a
x=q.d
if(x)w=B.ak
else w=e?B.av:B.n
v=A.S(10)
u=!x
if(!u||f)t=B.m
else t=e?B.fH:B.V
t=A.a5(t,-1,!u||f?1.5:1)
u=x?B.o:B.r
return A.c0(s,A.el(A.f(q.c,1,s,s,s,A.h(13,u,x?B.m:B.j).df(1.2),s,s),s,1),B.i,s,B.M,new A.K(w,s,t,v,s,s,B.t),p,r,B.eR,s)},
$C:"$3",
$R:3,
$S:5}
C.bgU.prototype={
$0(){return this.b.e.$1(this.a.a)},
$S:0}
C.bdS.prototype={
$3(d,e,f){var x,w,v,u,t,s=null,r=this.a,q=r.d
if(q)x=B.m
else x=e?B.av:B.n
if(f)w=B.m
else w=q?B.m:B.V
v=q?B.n:B.j
q=A.C(this.b,B.P,y.w).w.ax?B.E:B.a8
u=A.S(999)
t=A.a5(w,-1,f?1.5:1)
return A.c0(s,A.f(r.c,s,s,s,s,A.h(13,B.o,v),s,s),B.i,s,B.M,new A.K(x,s,t,u,s,s,B.t),q,s,B.iR,s)},
$C:"$3",
$R:3,
$S:5}
C.bbQ.prototype={
$0(){var x=this.a
x.cx=this.b
x.CW=null},
$S:0}
C.bbR.prototype={
$0(){var x=this.a
x.ax="preview"
x.cx=B.aF
x.CW=null},
$S:0}
C.bbS.prototype={
$0(){var x=this.a
x.ay=this.b
x.ch=null},
$S:0}
C.bbT.prototype={
$0(){var x=this.b.a,w=x[4],v=x[1],u=x[2]
this.a.CW=new A.UQ([x[0],v,u,w])},
$S:0}
C.bbU.prototype={
$0(){return this.a.ax=null},
$S:0}
C.bbM.prototype={
$0(){var x=this.a
x.ax="confirm"
x.CW=null},
$S:0}
C.bbN.prototype={
$0(){var x=this.a
x.ch=this.b
x.ay=null
x.as.dB(B.bv)},
$S:0}
C.bbO.prototype={
$0(){var x=this.b,w=this.c.a,v=w[4],u=w[1],t=w[2]
w=w[0]
x.CW=new A.UQ([w,u,t,v])
if(w||this.a.a==="not_allowed")x.ay=null},
$S:0}
C.bbP.prototype={
$0(){return this.a.ax=null},
$S:0}
C.bbL.prototype={
$0(){var x=this.a
x.v(new C.bbK(x))
x=x.gY()
x.b0($.bzr())
x.b0($.bzq())},
$S:0}
C.bbK.prototype={
$0(){return this.a.CW=null},
$S:0}
C.bc8.prototype={
$0(){var x=null,w=A.S(16)
return A.M(x,B.e4,B.i,x,x,new A.K(B.n,x,A.a5(B.V,-1,1),w,x,x,B.t),x,x,x,x,B.iT,x,x,x)},
$S:1096}
C.bc7.prototype={
$2(d,e){var x=C.bvR(d).a,w=x[4],v=x[1]
x=x[2]?this.a.ga1n():null
return new C.AT(w,v,x,new C.bc3(this.a),null)},
$S:z+13}
C.bc3.prototype={
$0(){return this.a.gY().b0($.bzr())},
$S:0}
C.bc6.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
if(J.dB(d)){x=A.S(16)
w=A.a5(B.V,-1,1)
return A.M(i,A.f("Nenhum produto habilitado para lan\xe7amento manual ainda.",i,i,i,i,A.h(this.b.a?16:14,B.q,B.j),i,i),B.i,i,i,new A.K(B.n,i,w,x,i,i,B.t),i,i,i,i,B.iT,i,i,i)}x=this.a
w=x.aCT(d)
w.toString
v=x.x
if(v==null)v=w.a==="cafe_arabica"?"MG":i
u=x.y
if(u!=null&&B.b.t(w.r,u)){u=x.y
u.toString
t=u}else t=B.b.gV(w.r)
u=this.b.a
s=u?16:20
r=A.S(16)
q=A.a5(B.V,-1,1)
p=A.f("1. Informar cota\xe7\xe3o semanal",i,i,i,i,A.h(15,B.J,B.j),i,i)
o=A.f("Preencha os dados da cota\xe7\xe3o e confira a pr\xe9via antes de publicar no Mercado. A fonte digitada aparece no card para o produtor.",i,i,i,i,A.h(u?15:14,B.q,B.f),i,i)
n=A.eN(new C.bc4(x,w,d,v,t))
m=x.ax
l=m==="preview"?"Validando\u2026":"Gerar pr\xe9via"
x=m!=null?i:new C.bc5(x,w)
m=A.hF(w.e,!1)
k=A.hF(w.f,!1)
j=y.p
return A.M(i,A.u(A.a([p,B.ai,o,B.aE,n,B.Z,A.bk(B.a4,A.a([new A.ah(l,x,B.ab,i,!1,i),A.f("Faixa aceita: "+m+" a "+k+" ("+w.c+")",i,i,i,i,A.h(u?15:14,B.q,B.f),i,i)],j),B.aK,8,10)],j),B.u,i,B.d,B.e),B.i,i,i,new A.K(B.n,i,q,r,i,i,B.t),i,i,i,i,new A.N(s,s,s,s),i,i,i)},
$S:z+14}
C.bc4.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.b,j=y.y,i=A.a([],j)
for(x=J.a2(m.c);x.p();){w=x.gA()
i.push(new A.ao(w.a,w.b))}x=m.a
w=x.ax!=null?l:new C.bbZ(x)
v=new A.ct("Produto *",i,k.a,w,l,l)
i=k.d
if(i){w=x.cx.h(0,"state")
u=x.ax!=null?l:new C.bc_(x)
t=new A.ct("UF *",D.acw,m.d,u,w,l)}else t=B.as
w=x.Q
w===$&&A.d()
u=A.cr(2020,1,1,0,0,0,0)
s=A.jy(!1,!1,w,x.ax!=null,l,"O servidor usa a segunda-feira da semana.",l,"Semana de refer\xeancia *",u,new C.bc0(x),B.fl)
r=A.bb(l,B.O,x.as,!1,x.cx.h(0,"price"),"Ex.: 1811,40",B.b2,"Valor *",l,1,!1,l,l,l)
j=A.a([],j)
for(k=k.r,w=k.length,q=0;q<k.length;k.length===w||(0,A.m)(k),++q){p=k[q]
j.push(new A.ao(p,p))}k=x.ax!=null?l:new C.bc1(x)
o=new A.ct("Unidade *",j,m.e,k,l,l)
n=A.bb(l,B.O,x.at,!1,x.cx.h(0,"source"),"Ex.: Cepea / Esalq \u2014 Caf\xe9 Ar\xe1bica",l,"Fonte *",l,1,!1,l,l,l)
if(!(e.b>=640)){k=A.a([v],y.p)
if(i)k.push(t)
k.push(s)
k.push(r)
k.push(o)
k.push(n)
return A.u(k,B.u,l,B.d,B.e)}k=y.p
j=A.a([A.I(v,3)],k)
if(i)B.b.n(j,A.a([B.cI,A.I(t,2)],k))
return A.u(A.a([A.B(j,B.x,l,B.d,B.e,l),A.B(A.a([A.I(s,1),B.cI,A.I(r,1),B.cI,A.I(o,1)],k),B.x,l,B.d,B.e,l),n],k),B.u,l,B.d,B.e)},
$S:91}
C.bbZ.prototype={
$1(d){var x=this.a
return x.v(new C.bbY(x,d))},
$S:2}
C.bbY.prototype={
$0(){var x=this.a
x.w=this.b
x.CW=x.ay=x.y=null},
$S:0}
C.bc_.prototype={
$1(d){var x=this.a
return x.v(new C.bbX(x,d))},
$S:2}
C.bbX.prototype={
$0(){var x=this.a
x.x=this.b
x.ay=null},
$S:0}
C.bc0.prototype={
$1(d){var x
if(d!=null){x=this.a
x.v(new C.bbW(x,d))}},
$S:41}
C.bbW.prototype={
$0(){var x=this.a
x.z=this.b
x.ay=null},
$S:0}
C.bc1.prototype={
$1(d){var x=this.a
return x.v(new C.bbV(x,d))},
$S:2}
C.bbV.prototype={
$0(){var x=this.a
x.y=this.b
x.ay=null},
$S:0}
C.bc5.prototype={
$0(){return this.a.E9(this.b)},
$S:0}
C.bc9.prototype={
$0(){var x=this.a
return x.v(new C.bc2(x))},
$S:0}
C.bc2.prototype={
$0(){return this.a.ay=null},
$S:0}
C.bbl.prototype={
$0(){return B.e4},
$S:1097}
C.bbk.prototype={
$2(d,e){var x=null
return A.f("N\xe3o foi poss\xedvel carregar o hist\xf3rico agora.",x,x,x,x,A.h(this.a.a?15:14,B.q,B.f),x,x)},
$S:1098}
C.bbj.prototype={
$1(d){var x,w,v,u,t,s,r,q=null
if(J.dB(d))return A.f("Nenhuma cota\xe7\xe3o lan\xe7ada manualmente ainda.",q,q,q,q,A.h(this.a.a?15:14,B.q,B.f),q,q)
x=y.p
w=A.a([],x)
for(v=A.ch(d,0,y.E),u=J.a2(v.a),v=v.b,t=new A.c3(u,v);t.p();){s=t.c
s=s>=0?new A.P(v+s,u.gA()):A.a0(A.aZ())
r=A.a([],x)
if(s.a>0)r.push(D.awi)
r.push(new C.ai1(s.b,q))
B.b.n(w,r)}return A.u(w,B.u,q,B.d,B.e)},
$S:z+15};(function installTearOffs(){var x=a._instance_0u
var w
x(w=C.Tt.prototype,"gaqC","aqD",0)
x(w,"gaFY","zG",0)
x(w,"gaxp","axq",0)
x(w,"galZ","am_",2)
x(w=C.Tu.prototype,"gaxs","EK",0)
x(w,"ga1n","axr",2)})();(function inheritance(){var x=a.inheritMany
x(A.J,[C.aC9,C.Ls,C.Lt,C.Dk,C.Dl,C.nB,C.mB,C.DG,C.DF,C.lE,C.Fi])
x(A.jS,[C.bvS,C.bwS,C.bwT,C.bwP,C.bwO,C.bxp,C.bbG,C.bbH,C.aZc,C.bdS,C.bc6,C.bbZ,C.bc_,C.bc0,C.bc1,C.bbj])
x(A.nm,[C.aRg,C.aRh,C.aRb,C.aRi,C.aRe,C.aRf,C.aRc,C.aRd,C.bxr,C.bxq,C.bbt,C.bbu,C.bbv,C.bbw,C.bbs,C.bbx,C.bby,C.bbr,C.bbq,C.bbp,C.bbo,C.bbD,C.bbE,C.bbC,C.bbF,C.bbB,C.bbA,C.bbz,C.b3W,C.bgU,C.bbQ,C.bbR,C.bbS,C.bbT,C.bbU,C.bbM,C.bbN,C.bbO,C.bbP,C.bbL,C.bbK,C.bc8,C.bc3,C.bbY,C.bbX,C.bbW,C.bbV,C.bc5,C.bc9,C.bc2,C.bbl])
x(A.lp,[C.uW,C.Mo])
x(A.mj,[C.Tt,C.Tu])
x(A.F,[C.Hu,C.ag5,C.Rr,C.afU,C.alS,C.Bg,C.akd,C.amb,C.ae1,C.amd,C.TO,C.ai2,C.ai3,C.AT,C.ai1])
x(A.tT,[C.ame,C.ai0])
x(A.nn,[C.bc7,C.bc4,C.bbk])})()
A.Bk(b.typeUniverse,JSON.parse('{"Fi":{"bJz":[]},"uW":{"Z":[],"e":[]},"Tt":{"a7":["uW"]},"Hu":{"F":[],"e":[]},"ag5":{"F":[],"e":[]},"Rr":{"F":[],"e":[]},"afU":{"F":[],"e":[]},"alS":{"F":[],"e":[]},"Bg":{"F":[],"e":[]},"akd":{"F":[],"e":[]},"amb":{"F":[],"e":[]},"ae1":{"F":[],"e":[]},"ame":{"Z":[],"e":[]},"amd":{"F":[],"e":[]},"TO":{"F":[],"e":[]},"Mo":{"Z":[],"e":[]},"AT":{"F":[],"e":[]},"Tu":{"a7":["Mo"]},"ai2":{"F":[],"e":[]},"ai3":{"F":[],"e":[]},"ai0":{"Z":[],"e":[]},"ai1":{"F":[],"e":[]}}'))
var y=(function rtii(){var x=A.ap
return{M:x("bI<r<nB>>"),g:x("bI<r<lE>>"),v:x("bI<r<mB>>"),T:x("Dk"),V:x("Ls"),U:x("Dl"),I:x("Lt"),C:x("nB"),d:x("t<aD>"),l:x("t<Ls>"),R:x("t<Lt>"),x:x("t<nB>"),k:x("t<fE>"),L:x("t<lE>"),K:x("t<mB>"),y:x("t<+id,label(b,b)>"),s:x("t<b>"),p:x("t<e>"),Y:x("r<nB>"),D:x("r<lE>"),B:x("r<mB>"),j:x("r<@>"),A:x("DF"),E:x("lE"),u:x("DG"),f:x("at<@,@>"),w:x("hW"),a:x("v2"),F:x("J"),N:x("b"),G:x("bu<+bytes,name,tooLarge(f8,b,o)?>"),b:x("ay<+bytes,name,tooLarge(f8,b,o)?>"),z:x("@"),S:x("q"),q:x("bGZ?"),t:x("bJz?"),W:x("+bytes,name,tooLarge(f8,b,o)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.WJ=new A.a6(0,1080,0,1/0)
D.a0_=new A.p(1,0.9647058823529412,0.984313725490196,0.9686274509803922,B.k)
D.a0e=new A.p(1,0.9215686274509803,0.7647058823529411,0.7450980392156863,B.k)
D.a14=new A.p(1,0.7647058823529411,0.8745098039215686,0.796078431372549,B.k)
D.a1s=new A.p(1,0.7176470588235294,0.8509803921568627,0.7607843137254902,B.k)
D.a1y=new A.p(1,0.9921568627450981,0.9529411764705882,0.9490196078431372,B.k)
D.zS=new A.N(0,0,0,3)
D.a5L=new A.ew(B.l4,"Sem servidor nesta pr\xe9-visualiza\xe7\xe3o","A importa\xe7\xe3o s\xf3 funciona com a conta conectada.",null,null,null)
D.a7k=new A.aj(62260,"MaterialIcons",null,!1)
D.Bg=new A.aj(62584,"MaterialIcons",null,!1)
D.a8M=new A.bg(B.dm,22,B.m,null,null,null)
D.az7=new A.ao("AC","AC \u2014 Acre")
D.azO=new A.ao("AL","AL \u2014 Alagoas")
D.azA=new A.ao("AM","AM \u2014 Amazonas")
D.az2=new A.ao("AP","AP \u2014 Amap\xe1")
D.ayZ=new A.ao("BA","BA \u2014 Bahia")
D.ayC=new A.ao("CE","CE \u2014 Cear\xe1")
D.azE=new A.ao("DF","DF \u2014 Distrito Federal")
D.azg=new A.ao("ES","ES \u2014 Esp\xedrito Santo")
D.aA8=new A.ao("GO","GO \u2014 Goi\xe1s")
D.azy=new A.ao("MA","MA \u2014 Maranh\xe3o")
D.ayv=new A.ao("MG","MG \u2014 Minas Gerais")
D.aA2=new A.ao("MS","MS \u2014 Mato Grosso do Sul")
D.azc=new A.ao("MT","MT \u2014 Mato Grosso")
D.azP=new A.ao("PA","PA \u2014 Par\xe1")
D.ayu=new A.ao("PB","PB \u2014 Para\xedba")
D.azI=new A.ao("PE","PE \u2014 Pernambuco")
D.aAR=new A.ao("PI","PI \u2014 Piau\xed")
D.az8=new A.ao("PR","PR \u2014 Paran\xe1")
D.ayo=new A.ao("RJ","RJ \u2014 Rio de Janeiro")
D.aA7=new A.ao("RN","RN \u2014 Rio Grande do Norte")
D.ayy=new A.ao("RO","RO \u2014 Rond\xf4nia")
D.ayt=new A.ao("RR","RR \u2014 Roraima")
D.ayI=new A.ao("RS","RS \u2014 Rio Grande do Sul")
D.azx=new A.ao("SC","SC \u2014 Santa Catarina")
D.aB9=new A.ao("SE","SE \u2014 Sergipe")
D.azK=new A.ao("SP","SP \u2014 S\xe3o Paulo")
D.azt=new A.ao("TO","TO \u2014 Tocantins")
D.acw=x([D.az7,D.azO,D.azA,D.az2,D.ayZ,D.ayC,D.azE,D.azg,D.aA8,D.azy,D.ayv,D.aA2,D.azc,D.azP,D.ayu,D.azI,D.aAR,D.az8,D.ayo,D.aA7,D.ayy,D.ayt,D.ayI,D.azx,D.aB9,D.azK,D.azt],y.y)
D.azl=new A.P(4,"4 semanas")
D.az0=new A.P(13,"13 semanas")
D.ayh=new A.P(26,"26 semanas")
D.aiJ=x([D.azl,D.az0,D.ayh],A.ap("t<+(q,b)>"))
D.alf=x([],y.x)
D.alg=x([],y.L)
D.alh=x([],y.K)
D.auy={"Content-Type":0}
D.arS=new A.ar(D.auy,["application/octet-stream"],A.ap("ar<b,b>"))
D.atw=new C.Mo(null)
D.awi=new A.ac(B.hD,B.rT,null)
D.ax5=new A.rh(!1,B.dm,B.m,40,B.pj,null)
D.aH6=new A.G(!0,B.a_,null,null,null,null,null,B.o,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aPW=new C.ai0(null)
D.aQN=new C.ame(null)
D.aQZ=new C.Hu(1,"Buscar",null,null)
D.aR_=new C.Hu(3,"Gravar",null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"chR","tD",()=>A.ft(new C.bwS(),y.t))
x($,"chS","bGp",()=>B.aG.$1$1(new C.bwT(),y.Y))
x($,"chO","bzr",()=>B.aG.$1$1(new C.bwP(),y.B))
x($,"chN","bzq",()=>B.aG.$1$1(new C.bwO(),y.D))})()};
(a=>{a["MwLCJgRfpANpZ3C/a+WwapkbvOA="]=a.current})($__dart_deferred_initializers__);