((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,C={
bPJ(d,e){var w,v,u=B.bz(d,".",""),t=e?A.c.eg(u,","):-1,s=t>=0,r=s?A.c.a5(u,0,t):u,q=B.b_("[^0-9]",!0,!1),p=B.bz(r,q,"")
if(s){r=A.c.bB(u,t+1)
q=B.b_("[^0-9]",!0,!1)
w=B.bz(r,q,"")}else w=""
r=p.length
if(r===0&&t<0)return""
for(v=0,q="";v<r;++v){if(v>0&&A.l.bq(r-v,3)===0)q+="."
q+=p[v]}s=s?q+","+w:q
return s.charCodeAt(0)==0?s:s},
bFc(d){var w,v,u,t,s,r,q
if(d<=0)return null
for(w=null,v=1/0,u=0;u<9;++u){t=D.aot[u]
s=d/t.d
r=3*s*s
if(r<1.8||r>4.5)continue
q=Math.abs(r-3)
if(q<v){w=new C.aHF(t,r,r*14.5038)
v=q}}return w},
cap(d,e,f){if(d.c.f)return f/100*d.b
return f/e*d.b},
c8G(d,e){if((e===A.vx||e===A.pu)&&d>=1000)return B.aL(d/1000,2)+"\xa0L"
if((e===A.vz||e===A.ps)&&d>=1000)return B.aL(d/1000,2)+"\xa0kg"
return B.aL(d,e.f||e===A.pu||e===A.ps?0:2)+"\xa0"+e.e},
arq(d,e,f,g,h,i,j){var w,v,u,t,s=null,r=d!=null,q=r&&d>0?d:g,p=Math.max(0,i-Math.max(0,e)),o=p/q,n=h!=null&&h>0&&f!=null&&f>0?A.h.am(o*(1e4/(h*f))):s,m=s,l=s,k=s
if(j!=null&&j>0){w=j*q
v=w*0.95
u=w*1.05
if(o>0){m=j/o
l=A.h.fF(m)
t=m-l
if(t>0.01&&t<0.99)k=t*p
else if(t>=0.99)++l}}else{u=s
v=u
w=v}return new C.aSF(p,o,q,r&&d>0,n,w,v,u,l,k,m)},
cbi(d,e){var w,v,u,t,s,r,q,p,o,n
if(e<=0)return null
w=d.abg()
if(w.length===0)return null
v=A.b.gV(w).a
u=A.b.gai(w).a
if(e<A.b.gV(w).b-0.000001)return new C.Ef(D.axU,v,v,u)
if(e>A.b.gai(w).b+0.000001)return new C.Ef(D.axV,u,v,u)
for(t=w.length-1,s=0;s<t;){r=w[s];++s
q=w[s]
p=r.b
if(e>=p-0.000001&&e<=q.b+0.000001){o=q.b-p
n=r.a
return new C.Ef(D.RN,A.h.bD(Math.abs(o)<1e-9?n:n+(e-p)/o*(q.a-n),v,u),v,u)}}return new C.Ef(D.RN,A.b.gai(w).a,v,u)},
cb7(d){var w,v,u,t,s=B.a([],x.G)
for(w=J.a2(d);w.p();){v=w.gA()
u=J.aw(v)
if(u.gB(v)<2)continue
t=A.c.H(u.h(v,0))
if(A.c.H(u.h(v,1)).toLowerCase()!=="pulverizador"||A.c.fD(t,"(inativa)"))continue
s.push(C.c5h(t))}return s},
c5h(d){var w,v,u,t=null,s=d.toLowerCase()
if(A.c.t(s,"arbus")||A.c.t(s,"turbo")||A.c.t(s,"atomizador")){if(A.c.t(s,"4000"))w=4000
else w=A.c.t(s,"1500")?1500:2000
return new C.o0(d,A.bp,w,50,t,12)}if(A.c.t(s,"4530"))return new C.o0(d,A.cJ,4500,50,72,t)
if(A.c.t(s,"4000")||A.c.t(s,"4040"))return new C.o0(d,A.cJ,4000,50,72,t)
if(A.c.t(s,"3500")||A.c.t(s,"350"))return new C.o0(d,A.cJ,3500,50,60,t)
if(A.c.t(s,"3030")||A.c.t(s,"3000")||A.c.t(s,"m4030")||A.c.t(s,"stronger"))return new C.o0(d,A.cJ,3000,50,60,t)
if(A.c.t(s,"2530")||A.c.t(s,"2500"))return new C.o0(d,A.cJ,2500,50,54,t)
if(A.c.t(s,"2000"))return new C.o0(d,A.cJ,2000,50,t,t)
v=B.b_("\\b(\\d{3,4})\\s*l\\b",!0,!1).eI(s)
if(v==null)w=t
else{u=v.b[1]
u.toString
w=B.fT(u,t)}return new C.o0(d,A.cJ,w!=null&&w>=200&&w<=1e4?w:t,50,t,t)},
bPL(d){var w=d>0.05?"+":""
return w+B.aL(d,1)+"%"},
cab(d,e,f){return d*(1e4/(f*e))/1000},
bEn(d,e,f,g,h,i,j){var w,v,u,t,s=null,r=d!=null,q=r&&d>0?d:f,p=Math.max(0,g-Math.max(0,e)),o=p/q,n=i!=null&&i>0&&h!=null&&h>0?A.h.am(o*(1e4/(i*h))):s,m=s,l=s,k=s
if(j!=null&&j>0){w=j*q
v=w*0.95
u=w*1.05
if(o>0){m=j/o
l=A.h.fF(m)
t=m-l
if(t>0.01&&t<0.99)k=t*p
else if(t>=0.99)++l}}else{u=s
v=u
w=v}return new C.aQm(p,o,q,r&&d>0,n,w,v,u,l,k,m)},
aI5:function aI5(d,e,f){this.a=d
this.b=e
this.c=f},
au0:function au0(d,e){this.a=d
this.b=e},
mt:function mt(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aHF:function aHF(d,e,f){this.a=d
this.b=e
this.c=f},
Je:function Je(d,e){this.a=d
this.b=e},
atQ:function atQ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aSF:function aSF(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n},
Nw:function Nw(d,e){this.a=d
this.b=e},
Ef:function Ef(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
o0:function o0(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aQl:function aQl(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aQm:function aQm(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n},
bup:function bup(){},
byD:function byD(){},
bDC(d,e,f,g,h,i,j){return new C.ani(h,j,e,g,f,d,i,null)},
fm(d,e,f,g,h,i,j,k,l,m,n){return new C.ag7(g,h,i,k,j,n,d,e,m,l,f,null)},
wi:function wi(d,e,f){this.c=d
this.a=e
this.b=f},
aog:function aog(d){this.a=d},
Jd:function Jd(d){this.a=d},
Rl:function Rl(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5){var _=this
_.w=d
_.x=e
_.y=f
_.z=g
_.Q=h
_.as=i
_.at=j
_.ax=k
_.ay=l
_.ch=m
_.CW=n
_.cx=o
_.cy=p
_.dx=_.db=!1
_.dy=q
_.fr=r
_.fx=s
_.fy=t
_.go=u
_.id=v
_.k1="PSI"
_.k2=5
_.k3=!1
_.k4=w
_.ok=a0
_.p1=a1
_.p2=a2
_.p3=a3
_.p4=a4
_.R8=a5
_.rx=_.RG=null
_.ry=!1
_.d=$
_.c=_.a=null},
aYO:function aYO(){},
aY7:function aY7(d,e){this.a=d
this.b=e},
aYN:function aYN(){},
aYR:function aYR(d,e){this.a=d
this.b=e},
aYP:function aYP(d,e,f){this.a=d
this.b=e
this.c=f},
aYQ:function aYQ(d,e){this.a=d
this.b=e},
aYU:function aYU(d,e){this.a=d
this.b=e},
aYX:function aYX(d,e){this.a=d
this.b=e},
aYS:function aYS(d,e){this.a=d
this.b=e},
aYV:function aYV(d){this.a=d},
aYT:function aYT(d,e){this.a=d
this.b=e},
aYW:function aYW(d,e,f){this.a=d
this.b=e
this.c=f},
aYv:function aYv(d){this.a=d},
aYu:function aYu(d){this.a=d},
aYw:function aYw(d){this.a=d},
aYt:function aYt(d){this.a=d},
aYK:function aYK(d){this.a=d},
aYJ:function aYJ(d){this.a=d},
aYL:function aYL(){},
aYM:function aYM(d,e,f){this.a=d
this.b=e
this.c=f},
aYI:function aYI(d){this.a=d},
aYn:function aYn(d){this.a=d},
aYo:function aYo(d){this.a=d},
aYm:function aYm(d){this.a=d},
aYp:function aYp(d){this.a=d},
aYz:function aYz(d){this.a=d},
aYA:function aYA(d){this.a=d},
aYy:function aYy(d){this.a=d},
aYB:function aYB(d){this.a=d},
aYC:function aYC(d,e){this.a=d
this.b=e},
aYD:function aYD(d){this.a=d},
aYx:function aYx(d){this.a=d},
aYE:function aYE(d){this.a=d},
aYd:function aYd(){},
aYe:function aYe(d){this.a=d},
aYc:function aYc(d,e){this.a=d
this.b=e},
aYf:function aYf(d,e){this.a=d
this.b=e},
aYb:function aYb(d,e){this.a=d
this.b=e},
aYg:function aYg(d,e){this.a=d
this.b=e},
aYh:function aYh(d){this.a=d},
aYi:function aYi(d){this.a=d},
aYa:function aYa(d,e){this.a=d
this.b=e},
aYj:function aYj(d){this.a=d},
aY9:function aY9(d){this.a=d},
aYk:function aYk(d){this.a=d},
aYl:function aYl(d){this.a=d},
aY8:function aY8(d,e){this.a=d
this.b=e},
aYr:function aYr(d){this.a=d},
aYs:function aYs(d){this.a=d},
aYq:function aYq(d,e){this.a=d
this.b=e},
aYG:function aYG(d){this.a=d},
aYH:function aYH(d){this.a=d},
aYF:function aYF(d,e){this.a=d
this.b=e},
Sx:function Sx(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
QP:function QP(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aUX:function aUX(d,e){this.a=d
this.b=e},
aUY:function aUY(d,e){this.a=d
this.b=e},
akD:function akD(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
apl:function apl(d,e){this.c=d
this.a=e},
apm:function apm(d,e){this.b=d
this.a=e},
ajg:function ajg(d,e){this.c=d
this.a=e},
ajh:function ajh(d,e){this.b=d
this.a=e},
JQ:function JQ(d,e,f){this.c=d
this.d=e
this.a=f},
av2:function av2(d,e){this.a=d
this.b=e},
av3:function av3(d,e){this.a=d
this.b=e},
aiG:function aiG(d,e,f){this.c=d
this.d=e
this.a=f},
bdT:function bdT(d,e){this.a=d
this.b=e},
bdU:function bdU(d,e){this.a=d
this.b=e},
ani:function ani(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
U2:function U2(d,e){this.c=d
this.a=e},
anf:function anf(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bnS:function bnS(){},
bnT:function bnT(d,e){this.a=d
this.b=e},
ag7:function ag7(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.c=d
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
_.a=o},
b43:function b43(d){this.a=d},
wH:function wH(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bmE:function bmE(d,e){this.a=d
this.b=e},
bmF:function bmF(d,e){this.a=d
this.b=e},
pW:function pW(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
iI:function iI(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
m3(d,e,f,g,h,i,j,k,l,m,n){return new C.aj9(g,n,d,h,i,k,j,e,m,l,f,null)},
G9:function G9(d,e,f){this.c=d
this.a=e
this.b=f},
aof:function aof(d){this.a=d},
JE:function JE(d){this.a=d},
Rw:function Rw(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var _=this
_.w=d
_.x=e
_.y=f
_.z=g
_.Q=h
_.as=i
_.at=j
_.ax=k
_.ay=l
_.ch=!1
_.CW=m
_.cx=n
_.cy=o
_.db=p
_.dx="kg"
_.dy=q
_.fr=r
_.fx=s
_.fy=t
_.go=null
_.id=!1
_.d=$
_.c=_.a=null},
aZN:function aZN(){},
aZq:function aZq(){},
aZM:function aZM(){},
aZR:function aZR(d,e){this.a=d
this.b=e},
aZQ:function aZQ(d,e){this.a=d
this.b=e},
aZU:function aZU(d){this.a=d},
aZO:function aZO(d,e){this.a=d
this.b=e},
aZS:function aZS(d,e){this.a=d
this.b=e},
aZP:function aZP(d,e){this.a=d
this.b=e},
aZT:function aZT(d,e){this.a=d
this.b=e},
aZL:function aZL(d){this.a=d},
aZK:function aZK(d){this.a=d},
aZH:function aZH(d){this.a=d},
aZG:function aZG(d){this.a=d},
aZI:function aZI(){},
aZJ:function aZJ(d,e,f){this.a=d
this.b=e
this.c=f},
aZF:function aZF(d){this.a=d},
aZC:function aZC(d){this.a=d},
aZD:function aZD(d){this.a=d},
aZE:function aZE(d){this.a=d},
aZB:function aZB(d){this.a=d},
aZu:function aZu(){},
aZv:function aZv(d){this.a=d},
aZt:function aZt(d,e){this.a=d
this.b=e},
aZw:function aZw(d){this.a=d},
aZs:function aZs(d,e){this.a=d
this.b=e},
aZx:function aZx(d,e){this.a=d
this.b=e},
aZr:function aZr(d,e){this.a=d
this.b=e},
aZy:function aZy(d,e){this.a=d
this.b=e},
aZz:function aZz(d){this.a=d},
aZA:function aZA(d){this.a=d},
aj9:function aj9(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.c=d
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
_.a=o},
bep:function bep(d){this.a=d},
Hp:function Hp(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bmB:function bmB(d,e){this.a=d
this.b=e},
bmC:function bmC(d,e){this.a=d
this.b=e},
Wd:function Wd(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
wu:function wu(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
op:function op(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bZG(){return new C.v8(null)},
aje:function aje(d,e){this.a=d
this.b=e},
v8:function v8(d){this.a=d},
ajf:function ajf(){this.c=this.a=this.d=null},
bfe:function bfe(d){this.a=d},
bfd:function bfd(d){this.a=d},
bff:function bff(d){this.a=d},
bfg:function bfg(d){this.a=d},
bfc:function bfc(d){this.a=d},
bfh:function bfh(d){this.a=d},
bfb:function bfb(d){this.a=d},
U7:function U7(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bfa:function bfa(d){this.a=d}},D,E
J=c[1]
B=c[0]
A=c[2]
C=a.updateHolder(c[7],C)
D=c[22]
E=c[16]
C.aI5.prototype={}
C.au0.prototype={}
C.mt.prototype={}
C.aHF.prototype={}
C.Je.prototype={
T(){return"CalibrationStatus."+this.b}}
C.atQ.prototype={}
C.aSF.prototype={}
C.Nw.prototype={
T(){return"PressureSuggestionStatus."+this.b}}
C.Ef.prototype={}
C.o0.prototype={}
C.aQl.prototype={}
C.aQm.prototype={}
C.wi.prototype={
T(){return"_CalcMode."+this.b}}
C.aog.prototype={
HX(d,e){var w,v=e.a
if(v.length===0)return e
w=C.bPJ(v,this.a)
return new B.bp(w,B.o9(A.G,w.length),A.a9)}}
C.Jd.prototype={
Z(){var w=$.af(),v=B.a([],x.n),u=x.N
return new C.Rl(A.cJ,D.wE,new B.ak(new B.bp("150",A.an,A.a9),w),new B.ak(new B.bp("12",A.an,A.a9),w),new B.ak(new B.bp("50",A.an,A.a9),w),new B.ak(A.K,w),new B.ak(new B.bp("1.500",A.an,A.a9),w),new B.ak(new B.bp("3,6",A.an,A.a9),w),new B.ak(new B.bp("6,5",A.an,A.a9),w),new B.ak(new B.bp("40",A.an,A.a9),w),new B.ak(new B.bp("3,5",A.an,A.a9),w),new B.ak(new B.bp("3",A.an,A.a9),w),new B.ak(new B.bp("2,5",A.an,A.a9),w),new B.ak(new B.bp("50",A.an,A.a9),w),new B.ak(new B.bp("49",A.an,A.a9),w),new B.ak(A.K,w),new B.ak(new B.bp("60",A.an,A.a9),w),new B.ak(A.K,w),new B.ak(A.K,w),v,new B.ak(new B.bp("3.000",A.an,A.a9),w),new B.ak(new B.bp("200",A.an,A.a9),w),new B.ak(A.K,w),new B.ak(new B.bp("4.000",A.an,A.a9),w),new B.ak(A.K,w),B.E(u,u))}}
C.Rl.prototype={
aA(){var w,v,u
this.aP()
for(w=this.gYf(),v=this.gano(),u=0;u<22;++u)w[u].a1(v)},
gYf(){var w=this
return B.a([w.y,w.z,w.Q,w.as,w.at,w.ax,w.ay,w.ch,w.CW,w.cx,w.cy,w.dy,w.fr,w.fx,w.fy,w.go,w.id,w.ok,w.p1,w.p2,w.p3,w.p4],x.B)},
m(){var w,v,u
for(w=this.gYf(),v=0;v<22;++v){u=w[v]
u.O$=$.af()
u.G$=0}this.ar()},
anp(){var w=this,v=w.RG
if(v!=null&&A.c.H(w.p1.a.a).length!==0)w.R8.l(0,v,A.c.H(w.p1.a.a))
w.v(new C.aYO())},
LL(d){this.v(new C.aY7(this,d))},
gNX(){var w=B.bO(this.y.a.a,!1),v=B.bO(this.z.a.a,!1),u=B.bO(this.Q.a.a,!1)
if(w==null||v==null||u==null)return null
return w*v*(u/100)/600},
ga15(){var w=B.bO(this.z.a.a,!1),v=B.bO(this.Q.a.a,!1),u=this.as.a.a,t=B.fT(B.bz(u,".",""),null)
if(w==null||v==null||t==null||t<=0)return null
return 600/(w*(t*v/100))},
gOv(){var w,v,u=this,t=B.bO(u.at.a.a,!1),s=B.bO(u.ax.a.a,!1),r=B.bO(u.ay.a.a,!1),q=u.ch.a.a,p=B.fT(B.bz(q,".",""),null)
if(t==null||s==null||r==null||p==null||p<=0)return null
w=p*2
v=t*s*r/600
return new C.aI5(v,v/w,w)},
ga20(){var w=B.bO(this.ax.a.a,!1),v=B.bO(this.ay.a.a,!1)
if(w==null||v==null)return null
return 600/(w*v)},
gLA(){if(this.w===A.bp){var w=this.gOv()
w=w==null?null:w.b}else w=this.gNX()
return w},
gaqh(){var w=this.k4
if(w.length!==0)return A.b.di(w,0,new C.aYN())/w.length
return B.bO(this.fx.a.a,!1)},
guC(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=B.bO(i.go.a.a,!1)
if(g==null)g=i.gLA()
w=i.gaqh()
v=B.bO(i.fy.a.a,!1)
if(g==null||w==null||v==null)return h
if(i.w===A.bp){u=B.bO(i.ax.a.a,!1)
t=B.bO(i.ay.a.a,!1)
s=i.ch.a.a
r=B.fT(B.bz(s,".",""),h)
q=u!=null&&t!=null&&r!=null&&r>0?w/1000*(60/v)*r*2*600/(u*t):h}else q=h
s=i.k2
p=i.w===A.cJ?B.bO(i.z.a.a,!1):h
o=i.w===A.cJ?B.bO(i.Q.a.a,!1):h
n=w/1000*(60/v)
m=(n-g)/g*100
l=Math.abs(m)
if(l<=s)k=D.y1
else k=l<=s+5?D.y2:D.y3
if(q==null)j=p!=null&&p>0&&o!=null&&o>0?n*600/(p*(o/100)):h
else j=q
return new C.atQ(n,g,m,k,j)},
gru(){var w=B.bO(this.p1.a.a,!0)
return w==null?0:w},
aAB(d,e){if(e.length<=1)return
B.Yh(A.n,new C.aYR(this,e),d,!0,!0,!1,E.S2,!0,!1,x.H)},
axv(d){var w,v,u=B.a([],x.S)
for(w=J.a2(d);w.p();){v=w.gA()
if(v.e===this.w)u.push(v)}return u},
aBG(d){var w,v,u,t=d.length
if(t===0)return null
for(w=this.rx,v=0;v<t;++v){u=d[v]
if(u.a===w)return u}return A.b.gV(d)},
q(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=null,a5="Vaz\xe3o por bico",a6=x.w,a7=B.C(b1,A.w,a6).w.a.a<760,a8=new B.d9(a7),a9=B.C(b1,A.w,a6).w,b0=B.C(b1,A.w,a6).w.a.a>=900
a6=a3.gY()
w=a6.L($.ii().$1("maquinario.maquinas"),x.y).gu()
v=C.cb7(w==null?A.cm:w)
if(!a3.ry&&v.length!==0){a3.ry=!0
$.al.ok$.push(new C.aYU(a3,v))}u=B.a([],x.G)
for(t=v.length,s=0;s<v.length;v.length===t||(0,B.m)(v),++s){r=v[s]
if(r.b===a3.w)u.push(r)}t=u.length
p=a3.RG
s=0
for(;;){if(!(s<t)){q=a4
break}r=u[s]
if(r.a===p){q=r
break}++s}if(q==null)q=t===0?a4:A.b.gV(u)
o=a6.L($.bTM(),x.P)
n=q==null?a4:o.h(0,q.a)
m=a3.axv(a6.L($.bG8(),x.U))
l=a3.aBG(m)
switch(a3.x.a){case 0:a6=a3.w===A.bp?a3.amU(a8):a3.amJ(a8)
break
case 1:a6=a3.amw(a8)
break
case 2:a6=!b0
a6=a3.w===A.bp?a3.amV(a8,l,m,a6):a3.amK(a8,l,m,a6)
break
default:a6=a4}switch(a3.x.a){case 0:if(a3.w===A.bp){k=a3.gOv()
j=a3.ga20()
a7=k==null
i=a7?a4:C.bFc(k.b)
h=a3.F6(n,a7?a4:k.a)
u=a7?"\u2014":B.aL(k.b*1000,0)+"\xa0mL/\u2060min"
if(a7)t="Informe taxa, velocidade, espa\xe7amento entre ruas e bicos."
else{t=B.a([B.aL(k.b,2)+"\xa0L/\u2060min"],x.s)
if(j!=null)t.push(B.aL(j,1)+"\xa0min/\u2060ha")
t.push(""+k.c+" bicos")
t=A.b.an(t," \xb7 ")}p=x.p
g=B.a([],p)
if(h!=null)A.b.n(g,B.a([A.N,B.f(h.b,a4,a4,a4,a4,B.h(14,A.o,h.a),a4,a4)],p))
if(i!=null)A.b.n(g,B.a([D.dD,new C.U2(i,a4)],p))
if(!a7)A.b.n(g,B.a([D.dD,new C.iI("Vaz\xe3o total ("+k.c+" bicos)",B.aL(k.a,1)+"\xa0L/\u2060min",!1,a4)],p))
a7=new C.pW(a5,u,t,g,a4)}else{f=a3.gNX()
u=f==null
i=u?a4:C.bFc(f)
t=a3.as.a.a
e=B.fT(B.bz(t,".",""),a4)
t=!u
d=t&&e!=null&&e>0?f*e:a4
j=a3.ga15()
h=a3.F6(n,d)
p=u?"\u2014":B.aL(f*1000,0)+"\xa0mL/\u2060min"
if(u)u="Informe taxa, velocidade e espa\xe7amento."
else{u=B.a([B.aL(f,2)+"\xa0L/\u2060min"],x.s)
if(j!=null)u.push(B.aL(j,1)+"\xa0min/\u2060ha")
u=A.b.an(u," \xb7 ")}g=x.p
a0=B.a([],g)
if(h!=null)A.b.n(a0,B.a([A.N,B.f(h.b,a4,a4,a4,a4,B.h(14,A.o,h.a),a4,a4)],g))
if(i!=null)A.b.n(a0,B.a([D.dD,new C.U2(i,a4)],g))
else if(t)A.b.n(a0,B.a([D.dD,B.f("Fora da faixa ISO 01\u201308 (1,8 a 4,5\xa0bar). Ajuste velocidade ou espa\xe7amento.",a4,a4,a4,a4,B.h(a7?15:14,A.q,A.f).fq(13),a4,a4)],g))
if(d!=null)A.b.n(a0,B.a([D.dD,new C.iI("Vaz\xe3o total ("+B.c(e)+" bicos)",B.aL(d,1)+"\xa0L/\u2060min",!1,a4)],g))
a7=new C.pW(a5,p,u,a0,a4)}break
case 1:a7=a3.amx(a8)
break
case 2:a7=a3.w===A.bp?a3.amW(a8):a3.amL(a8)
break
default:a7=a4}a1=!b0?a3.amN(a8,l,n):a4
a2=a9.a.a<760?16:40
a9=b0?420:1/0
u=a3.w
t=B.M(a4,new C.aiG(a3.x,new C.aYV(a3),a4),A.i,a4,a4,A.bF,a4,a4,a4,a4,new B.N(a2,0,a2,0),a4,a4,a4)
p=x.p
g=B.a([],p)
if(q!=null)A.b.n(g,B.a([new C.anf(q,v.length>1,new C.aYW(a3,b1,v),a4),A.R],p))
if(b0)g.push(B.B(B.a([B.I(a6,11),A.w9,B.I(a7,9)],p),A.x,a4,A.d,A.e,a4))
else{a6=B.a([a6],p)
if(a1==null)A.b.n(a6,B.a([A.aE,a7],p))
A.b.n(g,a6)}a6=B.a([new B.ac(new B.N(a2,6,a2,6),new B.aK(A.B,a4,a4,new B.bt(new B.a6(0,a9,0,1/0),new C.JQ(u,new C.aYX(a3,v),a4),a4),a4),a4),t,B.I(B.fX(new B.aK(A.ed,a4,a4,new B.bt(D.xv,B.u(g,A.u,a4,A.d,A.e),a4),a4),a4,new B.N(a2,14,a2,28),a4,A.ah),1)],p)
if(a1!=null)a6.push(a1)
return B.jq(B.u(a6,A.u,a4,A.d,A.e),A.n,!0)},
F6(d,e){var w,v
if(d==null||e==null)return null
w=C.cbi(d,e)
if(w==null)return null
switch(w.a.a){case 0:v=new B.Hc(A.m,"Regule em ~"+B.aL(A.h.am(w.b),0)+"\xa0PSI")
break
case 2:v=new B.Hc(A.cj,"Acima de "+B.aL(w.d,0)+"\xa0PSI \u2014 troque os bicos ou reduza a velocidade")
break
case 1:v=new B.Hc(A.cj,"Abaixo de "+B.aL(w.c,0)+"\xa0PSI \u2014 troque os bicos ou aumente a velocidade")
break
default:v=null}return v},
amN(d,e,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="Calibrar",f=i.x
if(f===D.wE){if(i.w===A.bp){w=i.gOv()
if(w==null)return h
v=i.ga20()
f=w.a
u=i.F6(a0,f)
t=w.b
s=B.a([B.aL(t,2)+"\xa0L/\u2060min"],x.s)
if(v!=null)s.push(B.aL(v,1)+"\xa0min/\u2060ha")
s.push("Total "+B.aL(f,1)+"\xa0L/\u2060min")
r=A.b.an(s," \xb7 ")
f=w.c
t=B.aL(t*1000,0)
s=u==null
q=s?h:u.b
s=s?h:u.a
return C.bDC(g,r,s,q,"Vaz\xe3o por bico \xb7 "+f+" bicos",new C.aYv(i),t+"\xa0mL/\u2060min")}p=i.gNX()
if(p==null)return h
v=i.ga15()
f=i.as.a.a
o=B.fT(B.bz(f,".",""),h)
u=i.F6(a0,o!=null&&o>0?p*o:h)
n=C.bFc(p)
f=B.a([B.aL(p,2)+"\xa0L/\u2060min"],x.s)
if(v!=null)f.push(B.aL(v,1)+"\xa0min/\u2060ha")
if(n!=null)f.push("ISO "+n.a.a+" \xb7 "+B.aL(n.b,1)+"\xa0bar")
r=A.b.an(f," \xb7 ")
f=B.aL(p*1000,0)
t=u==null
s=t?h:u.b
t=t?h:u.a
return C.bDC(g,r,t,s,"Vaz\xe3o por bico",new C.aYw(i),f+"\xa0mL/\u2060min")}if(f===D.Ur){m=i.w===A.bp
l=B.bO(m?i.p3.a.a:i.ok.a.a,!1)
k=B.bO(m?i.at.a.a:i.y.a.a,!1)
if(l==null||k==null)return h
f=i.gru()
t=i.guC()
t=t==null?h:t.e
s=B.bO(m?i.p4.a.a:i.p2.a.a,!1)
q=m?B.bO(i.ay.a.a,!1):h
j=C.arq(t,f,m?B.bO(i.cy.a.a,!1):h,k,q,l,s)
f=B.a(["Volume \xfatil "+B.aL(j.a,0)+"\xa0L"],x.s)
t=j.e
if(t!=null)f.push(B.aL(t,0)+" plantas")
t=j.z
if(t!=null){s=j.y
f.push(s!=null?B.c(j.x)+" cheios + "+B.aL(s,0)+"\xa0L":B.aL(t,1)+" tanques")}if(e!=null){t=e.f.length
s=t===1?"produto":"produtos"
f.push(""+t+" "+s)}t=j.d?y.f:"\xc1rea por tanque cheio"
s=m?2:1
s=B.aL(j.b,s)
return C.bDC(h,A.b.an(f," \xb7 "),h,h,t,h,s+"\xa0ha")}return h},
Yg(d,e){var w=this,v=null,u=w.dy,t=B.bO(u.a.a,!1),s=w.fr,r=B.bO(s.a.a,!1),q=t!=null&&r!=null?t/r*3.6:v,p=B.S(12),o=B.a5(A.I,-1,1),n=x.p
s=B.a([B.B(B.a([B.I(B.f("Medir velocidade no campo",v,v,v,v,B.h(13,A.o,A.j),v,v),1),new B.au(new C.aYK(w),new C.aYL(),"Fechar medi\xe7\xe3o de velocidade",v,0.97,v)],n),A.p,v,A.d,A.e,v),A.N,B.B(B.a([B.I(C.fm(u,"50",!1,"Dist\xe2ncia",v,v,v,v,v,A.U,"m"),1),A.aj,B.I(C.fm(s,"49",!1,"Tempo",v,v,v,v,v,A.U,"s"),1)],n),A.p,v,A.d,A.e,v)],n)
if(q!=null)A.b.n(s,B.a([A.F,B.B(B.a([B.I(B.f("Velocidade: "+B.aL(q,1)+"\xa0km/\u2060h",v,v,v,v,B.h(14,A.o,A.j),v,v),1),new B.ah("Usar",new C.aYM(w,e,q),A.ab,v,!1,v)],n),A.p,v,A.d,A.e,v)],n))
return B.M(v,B.u(s,A.u,v,A.d,A.e),A.i,v,v,new B.K(A.X,v,o,p,v,v,A.t),v,v,v,D.A_,A.hH,v,v,v)},
amJ(d){var w=this,v=null,u=w.z,t=w.Q,s=x.p
s=B.a([C.fm(w.y,"150",!1,"Taxa de aplica\xe7\xe3o",v,v,v,v,new C.aYn(w),D.acK,"L/\u2060ha"),A.L,B.B(B.a([B.I(C.fm(u,"12",!1,"Velocidade","Medir",D.u6,v,new C.aYo(w),v,A.U,"km/\u2060h"),1),A.aa,B.I(C.fm(t,"50",!1,"Espa\xe7amento",v,v,48,v,v,A.U,"cm"),1)],s),A.bx,v,A.d,A.e,v)],s)
if(w.dx)s.push(w.Yg(d,u))
s.push(A.N)
s.push(new C.wH(D.ajd,A.c.H(t.a.a),new C.aYp(w),v))
s.push(A.L)
s.push(C.fm(w.as,"60",!0,"Bicos na barra (opcional)",v,v,v,v,v,A.U,"bicos"))
return B.u(s,A.u,v,A.d,A.e)},
amU(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.CW,l=B.bO(m.a.a,!1),k=o.cx,j=B.bO(k.a.a,!1),i=o.ay,h=B.bO(i.a.a,!1)
if(l!=null&&j!=null&&h!=null){w=l*j*1e4/h
v=new C.au0(w,A.l.bD(A.h.am(w*80/1000/50)*50,200,4000))}else v=n
u=C.fm(o.at,"1.500",!1,"Taxa de aplica\xe7\xe3o",n,n,n,n,new C.aYz(o),D.amS,"L/\u2060ha")
t=B.S(12)
s=B.a5(A.I,-1,1)
r=x.p
q=B.a([new B.au(new C.aYA(o),new C.aYB(o),"Volume de calda sugerido pela copa",n,0.99,n)],r)
if(o.db){m=B.a([B.B(B.a([B.I(C.fm(m,"3,5",!1,"Altura da copa",n,n,n,n,n,A.U,"m"),1),A.aj,B.I(C.fm(k,"3,0",!1,"Largura da copa",n,n,n,n,n,A.U,"m"),1)],r),A.p,n,A.d,A.e,n)],r)
if(v!=null){k=B.f("Sugerido: "+B.aL(v.b,0)+"\xa0L/\u2060ha",n,n,n,n,B.h(14,A.o,A.j),n,n)
p=B.aL(v.a,0)
A.b.n(m,B.a([A.F,B.B(B.a([B.I(B.u(B.a([k,B.f("Copa "+p+"\xa0m\xb3/ha \xb7 80\xa0mL/m\xb3",n,n,n,n,B.h(d.a?15:14,A.q,A.f).fq(12),n,n)],r),A.x,n,A.d,A.e),1),A.S,new B.ah("Usar",new C.aYC(o,v),A.ab,n,!1,n)],r),A.p,n,A.d,A.e,n)],r))}q.push(new B.ac(D.A8,B.u(m,A.u,n,A.d,A.e),n))}m=o.ax
r=B.a([u,A.F,B.M(n,B.u(q,A.u,n,A.d,A.e),A.i,n,n,new B.K(A.X,n,s,t,n,n,A.t),n,n,n,n,n,n,n,n),A.L,B.B(B.a([B.I(C.fm(m,"3,6",!1,"Velocidade","Medir",D.u6,n,new C.aYD(o),n,A.U,"km/\u2060h"),1),A.aa,B.I(C.fm(i,"6,5",!1,"Entre ruas",n,n,48,n,n,A.U,"m"),1)],r),A.bx,n,A.d,A.e,n)],r)
if(o.dx)r.push(o.Yg(d,m))
r.push(A.L)
r.push(C.fm(o.ch,"40",!0,"Bicos abertos por lado",n,n,n,n,new C.aYE(o),D.ae9,"por lado"))
return B.u(r,A.u,n,A.d,A.e)},
amw(d){var w,v,u,t,s,r,q=this,p=null,o=q.gLA(),n=q.k4,m=n.length
if(m===0)w=p
else{m=A.b.di(n,0,new C.aYd())
v=n.length
w=m/v
m=v}m=m===0?"Coleta em 1 bico":"Pr\xf3ximo bico (m\xe9dia de "+m+")"
v=o==null
u=v?"765":"Alvo: "+B.aL(o*1000,0)+"\xa0mL"
t=x.p
m=B.a([B.B(B.a([B.I(C.fm(q.fx,u,!1,m,p,p,p,p,p,A.U,"mL"),1),A.S,new B.ah("Somar bico",new C.aYe(q),A.af,p,!1,p)],t),A.bx,p,A.d,A.e,p)],t)
if(n.length!==0){u=B.a([],t)
for(s=0;s<n.length;s=r){r=s+1
u.push(new B.au(new C.aYf(q,s),new C.aYg(q,s),"Remover bico "+r,p,0.97,p))}u=B.a([A.N,B.bk(A.a4,u,A.ap,6,6)],t)
if(w!=null)A.b.n(u,B.a([A.Z,B.f("M\xe9dia de "+n.length+" bicos: "+B.aL(w,0)+"\xa0mL",p,p,p,p,B.h(13,A.o,A.j),p,p)],t))
A.b.n(m,u)}m.push(A.L)
n=q.fy
m.push(B.B(B.a([B.I(C.fm(n,"60",!0,"Tempo da coleta",p,p,p,p,p,A.U,"s"),1),A.aj,B.I(new C.wH(D.Em,A.c.H(n.a.a),new C.aYh(q),p),2)],t),A.bx,p,A.d,A.e,p))
m.push(A.L)
n=q.k1
u=n==="PSI"?"150":"10"
m.push(B.B(B.a([B.I(C.fm(q.id,u,!1,"Press\xe3o (opcional)",p,p,p,p,p,A.U,n),1),A.aj,B.I(new C.wH(D.amI,n,new C.aYi(q),p),1)],t),A.bx,p,A.d,A.e,p))
m.push(A.L)
n=v?"0,73":"Usando "+(B.aL(o,2)+"\xa0L/\u2060min")+" da aba Vaz\xe3o"
m.push(C.fm(q.go,n,!1,"Vaz\xe3o alvo (opcional)",p,p,p,p,p,A.U,"L/\u2060min"))
m.push(A.F)
n=B.S(12)
v=B.a5(A.I,-1,1)
u=B.a([new B.au(new C.aYj(q),new C.aYk(q),"Avan\xe7ado",p,0.99,p)],t)
if(q.k3)u.push(new B.ac(D.A8,B.u(B.a([B.f("Margem de toler\xe2ncia",p,p,p,p,B.h(d.a?13:12,A.r,A.f).lg(A.f,13),p,p),A.h5,new C.wH(D.ajy,""+A.h.am(q.k2),new C.aYl(q),p)],t),A.u,p,A.d,A.e),p))
m.push(B.M(p,B.u(u,A.u,p,A.d,A.e),A.i,p,p,new B.K(A.X,p,v,n,p,p,A.t),p,p,p,p,p,p,p,p))
return B.u(m,A.u,p,A.d,A.e)},
amx(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="Vaz\xe3o medida",f=B.bO(i.go.a.a,!1)
if(f==null)f=i.gLA()
w=B.bO(i.fy.a.a,!1)
v=i.guC()
if(v==null){u=f==null
t=u?"\u2014":"Alvo "+(B.aL(f*1000,0)+"\xa0mL/\u2060min")
s=x.p
r=B.a([],s)
if(!u&&w!=null)A.b.n(r,B.a([D.dD,new C.iI("Esperado em "+B.aL(w,0)+"\xa0s",B.aL(f*1000*(w/60),0)+"\xa0mL",!1,h)],s))
return new C.pW(g,t,"Digite a coleta de um ou mais bicos para conferir.",r,h)}q=A.h.am(i.k2)
switch(v.d.a){case 0:u=new B.P(A.m,"Dentro de \xb1"+q+"% \xb7 pode aplicar")
break
case 1:u=""+q
u=new B.P(A.cj,v.c>0?"Acima de "+u+"% \xb7 reduza a press\xe3o":"Abaixo de "+u+"% \xb7 aumente a press\xe3o")
break
case 2:u=new B.P(A.a_,v.c>0?"Fora da margem \xb7 revise ponta ou press\xe3o":"Fora da margem \xb7 verifique filtro ou bico")
break
default:u=h}p=u.a
o=u.b
n=A.c.H(i.id.a.a)
u=i.k4.length
u=u>1?"Vaz\xe3o medida (m\xe9dia de "+u+" bicos)":g
t=v.a
s=B.aL(t*1000,0)
t=B.aL(t,2)
r=C.bPL(v.c)
m=B.aL(v.b*1000,0)
l=x.p
k=B.a([A.F,B.B(B.a([B.M(h,h,A.i,h,h,new B.K(p,h,h,h,h,h,A.c0),h,8,h,h,h,h,h,8),A.S,B.I(B.f(o,h,h,h,h,B.h(14,A.o,p),h,h),1)],l),A.p,h,A.d,A.e,h)],l)
j=v.e
if(j!=null)A.b.n(k,B.a([D.dD,new C.iI("Taxa real aplicada (usada no Tanque)",B.aL(j,0)+"\xa0L/\u2060ha",!1,h)],l))
if(n.length!==0)A.b.n(k,B.a([A.Z,new C.iI("Press\xe3o registrada",n+"\xa0"+i.k1,!1,h)],l))
return new C.pW(u,s+"\xa0mL/\u2060min",t+"\xa0L/\u2060min \xb7 desvio "+r+" \xb7 alvo "+(m+"\xa0mL/\u2060min"),k,h)},
amK(d,e,f,g){var w,v,u,t=this,s=null,r=t.ok,q=B.bO(r.a.a,!1),p=t.y,o=B.bO(p.a.a,!1),n=t.guC(),m=n==null?s:n.e
n=t.p2
w=B.bO(n.a.a,!1)
v=q!=null&&o!=null?C.arq(m,t.gru(),s,o,s,q,w):s
u=x.p
p=B.a([C.fm(r,"3.000",!1,"Capacidade do tanque",s,s,s,s,new C.aYr(t),D.agx,"L"),A.L,B.B(B.a([B.I(C.fm(t.p1,"200",!0,"Sobra no fundo",s,s,s,s,s,A.U,"L"),1),A.aa,B.I(C.fm(p,"150",!1,"Taxa planejada",s,s,s,s,s,A.U,"L/\u2060ha"),1)],u),A.x,s,A.d,A.e,s)],u)
if(m!=null)A.b.n(p,B.a([A.Z,B.f("Usando taxa real da calibra\xe7\xe3o ("+(B.aL(m,0)+"\xa0L/\u2060ha")+")",s,s,s,s,B.h(12,A.r,A.f),s,s)],u))
p.push(A.L)
p.push(C.fm(n,"70",!1,"\xc1rea do talh\xe3o (opcional)",s,s,s,s,s,A.U,"ha"))
if(g&&v!=null&&v.f!=null&&w!=null)A.b.n(p,B.a([A.R,new C.Sx("Planejamento do talh\xe3o",w,t.gru(),v,s)],u))
if(e!=null&&v!=null)A.b.n(p,B.a([A.R,new C.QP(e,f,new C.aYs(t),v.a,v.c,s)],u))
return B.u(p,A.u,s,A.d,A.e)},
amL(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=B.bO(l.ok.a.a,!1),i=B.bO(l.y.a.a,!1)
if(j==null||i==null)return D.UO
w=B.bO(l.p2.a.a,!1)
v=l.gru()
u=l.guC()
t=C.arq(u==null?k:u.e,v,k,i,k,j,w)
v=t.d?y.f:"\xc1rea por tanque cheio"
u=B.aL(t.b,1)
s=B.aL(t.a,0)
r=B.aL(t.c,0)
q=x.p
p=B.a([],q)
o=t.f
if(o!=null){o=B.aL(o,0)
n=t.r
n.toString
n=B.aL(n,0)
m=t.w
m.toString
A.b.n(p,B.a([D.dD,new C.iI("Calda total necess\xe1ria",o+"\xa0L",!0,k),A.Z,new C.iI("Faixa aceit\xe1vel (\xb15%)",n+" a "+B.aL(m,0)+"\xa0L",!1,k)],q))}o=t.z
if(o!=null){n=t.y
A.b.n(p,B.a([A.Z,new C.iI("Tanques necess\xe1rios",n!=null?B.c(t.x)+" cheios + "+B.aL(n,0)+"\xa0L":B.aL(o,1)+" tanques",!0,k)],q))}return new C.pW(v,u+"\xa0ha","Volume \xfatil "+s+"\xa0L \xb7 "+(r+"\xa0L/\u2060ha"),p,k)},
amV(d,e,f,g){var w,v,u,t,s=this,r=null,q=s.p3,p=B.bO(q.a.a,!1),o=s.at,n=B.bO(o.a.a,!1),m=s.guC(),l=m==null?r:m.e
m=s.p4
w=B.bO(m.a.a,!1)
if(p!=null&&n!=null){v=s.gru()
u=B.bO(s.ay.a.a,!1)
t=C.arq(l,v,B.bO(s.cy.a.a,!1),n,u,p,w)}else t=r
v=x.p
o=B.a([C.fm(q,"4.000",!1,"Capacidade do tanque",r,r,r,r,new C.aYG(s),D.akA,"L"),A.L,B.B(B.a([B.I(C.fm(s.p1,"200",!0,"Sobra no fundo",r,r,r,r,r,A.U,"L"),1),A.aa,B.I(C.fm(o,"1.500",!1,"Taxa planejada",r,r,r,r,r,A.U,"L/\u2060ha"),1)],v),A.x,r,A.d,A.e,r)],v)
if(l!=null)A.b.n(o,B.a([A.Z,B.f("Usando taxa real da calibra\xe7\xe3o ("+(B.aL(l,0)+"\xa0L/\u2060ha")+")",r,r,r,r,B.h(12,A.r,A.f),r,r)],v))
if(e!=null&&t!=null)A.b.n(o,B.a([A.R,new C.QP(e,f,new C.aYH(s),t.a,t.c,r)],v))
o.push(A.L)
o.push(C.fm(m,"16,4",!1,"\xc1rea do talh\xe3o (opcional)",r,r,r,r,r,A.U,"ha"))
if(g&&t!=null&&t.f!=null&&w!=null)A.b.n(o,B.a([A.R,new C.Sx("Planejamento da quadra",w,s.gru(),t,r)],v))
o.push(A.L)
o.push(B.B(B.a([B.I(C.fm(s.ay,"6,5",!1,"Entre ruas",r,r,r,r,r,A.U,"m"),1),A.aa,B.I(C.fm(s.cy,"2,5",!1,"Entre plantas (opcional)",r,r,r,r,r,A.U,"m"),1)],v),A.x,r,A.d,A.e,r))
return B.u(o,A.u,r,A.d,A.e)},
amW(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=B.bO(m.p3.a.a,!1),j=B.bO(m.at.a.a,!1)
if(k==null||j==null)return D.UO
w=m.gru()
v=m.guC()
v=v==null?l:v.e
u=B.bO(m.p4.a.a,!1)
t=B.bO(m.ay.a.a,!1)
s=C.arq(v,w,B.bO(m.cy.a.a,!1),j,t,k,u)
w=s.d?y.f:"\xc1rea por tanque cheio"
v=B.aL(s.b,2)
u=B.aL(s.a,0)
t=B.aL(s.c,0)
r=x.p
q=B.a([],r)
p=s.e
if(p!=null)A.b.n(q,B.a([D.dD,new C.iI("Plantas por tanque",B.aL(p,0)+" plantas",!0,l)],r))
p=s.f
if(p!=null){p=B.aL(p,0)
o=s.r
o.toString
o=B.aL(o,0)
n=s.w
n.toString
A.b.n(q,B.a([D.dD,new C.iI("Calda total necess\xe1ria",p+"\xa0L",!0,l),A.Z,new C.iI("Faixa aceit\xe1vel (\xb15%)",o+" a "+B.aL(n,0)+"\xa0L",!1,l)],r))}p=s.z
if(p!=null){o=s.y
A.b.n(q,B.a([A.Z,new C.iI("Tanques necess\xe1rios",o!=null?B.c(s.x)+" cheios + "+B.aL(o,0)+"\xa0L":B.aL(p,1)+" tanques",!0,l)],r))}return new C.pW(w,v+"\xa0ha","Volume \xfatil "+u+"\xa0L \xb7 "+(t+"\xa0L/\u2060ha"),q,l)}}
C.Sx.prototype={
q(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=B.C(d,A.w,x.w).w.a.a<760,k=n.f,j=k.f
j.toString
w=k.r
w.toString
v=k.w
v.toString
u=k.z
if(u==null)t="\u2014"
else{s=k.y
t=s!=null?B.c(k.x)+" cheios + "+B.aL(s,0)+"\xa0L":B.aL(u,1)+" tanques"}u=B.S(14)
s=B.a5(A.V,-1,1)
r=B.f(n.c,m,m,m,m,B.h(13,A.o,A.j),m,m)
q=B.aL(n.d,1)
p=B.aL(k.c,0)
o=x.p
v=B.a([r,A.am,B.f(q+"\xa0ha \xd7 "+(p+"\xa0L/\u2060ha"),m,m,m,m,B.h(l?15:14,A.q,A.f).fq(12),m,m),D.nf,new C.iI("Calda total necess\xe1ria",B.aL(j,0)+"\xa0L",!0,m),A.N,new C.iI("Faixa aceit\xe1vel (\xb15%)",B.aL(w,0)+" a "+B.aL(v,0)+"\xa0L",!1,m),A.N,new C.iI("Tanques necess\xe1rios",t,!0,m)],o)
j=n.e
if(j>0){j=B.aL(j,0)
k=B.aL(k.a,0)
A.b.n(v,B.a([A.Z,B.f("Descontando "+j+"\xa0L de sobra ("+k+"\xa0L \xfateis por tanque).",m,m,m,m,B.h(l?15:14,A.q,A.f).fq(12),m,m)],o))}return B.M(m,B.u(v,A.u,m,A.d,A.e),A.i,m,m,new B.K(A.n,m,s,u,m,m,A.t),m,m,m,m,A.cs,m,m,m)}}
C.QP.prototype={
q(d){var w,v,u,t,s,r,q,p=this,o=null,n=B.C(d,A.w,x.w).w,m=B.S(14),l=B.a5(A.V,-1,1),k=x.p,j=B.a([],k),i=p.d
if(i.length>1){w=B.a([],k)
for(v=i.length,u=p.c.a,t=0;t<i.length;i.length===v||(0,B.m)(i),++t){s=i[t]
w.push(new B.au(new C.aUX(p,s),new C.aUY(p,s),s.d,s.a===u,0.98,o))}A.b.n(j,B.a([B.bk(A.a4,w,A.ap,6,6),A.F],k))}i=p.c
j.push(B.f("Recomenda\xe7\xe3o do agr\xf4nomo \xb7 "+i.b+" \xb7 "+i.c,o,o,o,o,B.h(12,A.o,A.f),o,o))
j.push(A.am)
j.push(B.f(i.d,o,o,o,o,B.h(13,A.r,A.j),o,o))
j.push(D.nf)
for(w=i.f,v=p.f,u=p.r,r=0;r<w.length;++r){q=B.a([],k)
if(r>0)q.push(A.F)
q.push(new C.akD(w[r],v,u,o))
A.b.n(j,q)}i=i.x
if(i!=null&&A.c.H(i).length!==0)A.b.n(j,B.a([D.nf,B.f(i,o,o,o,o,B.h(n.a.a<760?15:14,A.q,A.f).fq(12),o,o)],k))
return B.M(o,B.u(j,A.u,o,A.d,A.e),A.i,o,o,new B.K(A.n,o,l,m,o,o,A.t),o,o,o,o,A.cs,o,o,o)}}
C.akD.prototype={
q(d){var w=null,v=this.c,u=C.cap(v,this.e,this.d),t=x.p
return B.B(B.a([B.I(B.u(B.a([B.f(v.a,w,w,w,w,B.h(14,A.o,A.j),w,w),B.f("Dose: "+B.bEG(v),w,w,w,w,B.h(12,A.q,A.f),w,w)],t),A.x,w,A.d,A.e),1),A.aa,B.u(B.a([B.f(C.c8G(u,v.c),w,w,w,w,B.h(15,A.J,A.j).dk(A.A),w,w),B.f("por tanque",w,w,w,w,B.h(11,A.q,A.f),w,w)],t),A.bx,w,A.d,A.e)],t),A.p,w,A.d,A.e,w)}}
C.apl.prototype={
q(d){var w=null
return B.eu(w,w,w,new C.apm(this.c,w),D.T5)}}
C.apm.prototype={
aR(a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1=a6.a,a2=a6.b,a3=$.ag(),a4=B.aC()
a4.r=this.b.gu()
a4.b=A.aT
a4.c=1.5
a4.d=A.e5
a4.e=A.eD
w=a1*0.5
a5.f8(new B.k(w,a2*0.14),new B.k(w,a2*0.88),a4)
v=a2*0.18
a5.Hq(B.aL2(new B.k(w,v),v,a1*0.16),a4)
for(v=[0.34,0.52,0.7],u=a5.a,t=a1*0.56,s=a1*0.78,r=a1*0.74,q=x.v,p=a1*0.44,o=a1*0.22,n=a1*0.26,a3=a3.r,m=0;m<3;++m){l=v[m]
k=B.a([],q)
j=new B.bJ(a3,A.a6,a0,a0,k)
i=a2*(l+0.08)
k.push(new B.dm(w,i))
h=a2*(l+0.02)
g=a2*(l-0.08)
k.push(new B.nS(o,h,n,g))
f=a2*(l-0.04)
k.push(new B.nS(p,f,w,i))
e=a4.cj()
k=j.ghA().a.snapshot()
u.drawPath((j.e=new B.kr(k)).a,e)
e.delete()
k=B.a([],q)
d=new B.bJ(a3,A.a6,a0,a0,k)
k.push(new B.dm(w,i))
k.push(new B.nS(s,h,r,g))
k.push(new B.nS(t,f,w,i))
e=a4.cj()
k=d.ghA().a.snapshot()
u.drawPath((d.e=new B.kr(k)).a,e)
e.delete()}},
cJ(d){return!d.b.k(0,this.b)}}
C.ajg.prototype={
q(d){var w=null
return B.eu(w,w,w,new C.ajh(this.c,w),D.T5)}}
C.ajh.prototype={
aR(d,e){var w,v,u,t,s=e.a,r=e.b,q=$.ag(),p=B.aC()
p.r=this.b.gu()
p.b=A.aT
p.c=1.5
p.d=A.e5
p.e=A.eD
w=s*0.5
v=r*0.6
d.h5(new B.k(w,v),s*0.3,p)
d.f8(new B.k(w,r*0.3),new B.k(w,r*0.16),p)
u=new B.bJ(q.r,A.a6,null,null,B.a([],x.v))
q=s*0.52
t=r*0.24
u.ad(new B.dm(q,t))
u.ad(new B.nS(s*0.74,r*0.12,s*0.78,t))
u.ad(new B.nS(s*0.66,r*0.34,q,t))
d.d8(u,p)
d.Hp(B.rv(new B.k(w,v),s*0.19),-2.57610597594363,1.0681415022205298,!1,p)},
cJ(d){return!d.b.k(0,this.b)}}
C.JQ.prototype={
q(d){var w,v,u,t,s=null,r=B.S(11),q=B.a5(A.I,-1,1),p=B.a([],x.p)
for(w=this.c,v=0;v<2;++v){u=D.aiH[v]
t=u===A.cJ?"Lavoura":"Pomar"
p.push(new B.bF(1,A.a2,new B.au(new C.av2(this,u),new C.av3(this,u),t,w===u,0.98,s),s))}return new B.ix(B.M(s,B.B(p,A.p,s,A.d,A.e,s),A.i,s,s,new B.K(A.X,s,q,r,s,s,A.t),s,s,s,s,A.iU,s,s,s),D.aM3)}}
C.aiG.prototype={
q(d){var w,v,u,t=null,s=B.a([],x.p)
for(w=this.c,v=0;v<3;++v){u=D.anI[v]
s.push(new B.bF(1,A.a2,new B.au(new C.bdT(this,u),new C.bdU(this,u),u.c,w===u,0.99,t),t))}return B.B(s,A.p,t,A.d,A.e,t)}}
C.ani.prototype={
q(d){var w,v=this,u=null,t=B.C(d,A.w,x.w).w.a.a<760,s=x.p,r=B.a([B.f(v.c,1,A.H,u,u,B.h(t?15:14,A.q,A.f).fq(12),u,u),B.hr(A.B,B.f(v.d,1,u,u,u,B.h(20,A.J,A.j).dk(A.A),u,u),A.bq)],s),q=v.f
if(q!=null){w=v.r
A.b.n(r,B.a([A.am,B.f(q,2,A.H,u,u,B.h(13,A.o,w==null?A.m:w),u,u)],s))}q=v.e
if(q.length!==0)r.push(B.f(q,1,A.H,u,u,B.h(t?15:14,A.q,A.f).fq(12),u,u))
t=B.a([B.I(B.u(r,A.x,u,A.d,A.v),1)],s)
r=v.w
if(r!=null&&v.x!=null)A.b.n(t,B.a([A.aa,new B.ah(r,v.x,A.ab,u,!1,u)],s))
return B.M(u,B.B(t,A.p,u,A.d,A.e,u),A.i,u,u,D.xB,u,u,u,u,A.nk,u,u,u)}}
C.U2.prototype={
q(d){var w=null,v=B.C(d,A.w,x.w).w.a.a<760,u=this.c,t=u.a,s=B.S(7),r=t.e,q=B.a5(r?A.V:A.aq,-1,1),p=t.a
s=B.M(A.Q,B.f(p,w,w,w,w,B.h(11,A.J,r?A.j:A.n),w,w),A.i,w,w,new B.K(t.c,w,q,s,w,w,A.t),w,30,w,w,w,w,w,30)
t=B.f("Ponta ISO "+p+" \xb7 "+t.b,w,w,w,w,B.h(v?16:14,A.o,A.j).fq(14),w,w)
r=B.aL(u.b,1)
u=B.aL(u.c,0)
q=x.p
return B.B(B.a([s,A.aj,B.I(B.u(B.a([t,B.f(r+"\xa0bar ("+u+"\xa0PSI)",w,w,w,w,B.h(v?15:14,A.q,A.f).fq(13),w,w)],q),A.x,w,A.d,A.e),1)],q),A.p,w,A.d,A.e,w)}}
C.anf.prototype={
q(d){var w=this,v=w.c,u=v.c,t=v.a
if(u!=null)t=t+" \xb7 "+B.aL(u,0)+"\xa0L"
v=w.d?w.e:new C.bnS()
return new B.au(v,new C.bnT(w,t),"Pulverizador "+t,null,0.99,null)}}
C.ag7.prototype={
q(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=B.C(d,A.w,x.w).w,k=n.d,j=k!=null
if(j)w=48
else{v=n.r
w=v==null?0:v}v=n.c
u=x.p
t=B.a([B.I(B.f(v,1,A.H,m,m,B.h(l.a.a<760?13:12,A.r,A.f).lg(A.f,13),m,m),1)],u)
if(j&&n.f!=null){l=n.f
l.toString
t.push(new B.bw(1,A.a0,new B.au(l,new C.b43(n),k+" "+v,m,0.94,m),m))}l=B.B(t,A.p,m,A.d,A.e,m)
k=B.aX(m,w>0?0:5,m)
j=n.x
v=n.as
t=v?A.cy:A.b2
v=B.a([new B.y5(v?B.b_("[0-9.]",!0,!1):B.b_("[0-9.,]",!0,!1),!0,""),new C.aog(!v)],x.V)
s=B.h(17,A.o,A.j).dk(A.A)
r=B.h(14,A.q,A.f)
q=B.h(14,A.r,A.f)
s=B.a([new B.bt(new B.a6(0,1/0,w,1/0),l,m),k,B.l1(m,A.U,!1,j,m,B.kK(m,m,m,D.Aa,m,m,m,m,!0,new B.eD(4,B.S(10),A.ix),m,m,m,m,m,A.n,!0,m,m,m,m,new B.eD(4,B.S(10),A.iw),m,m,m,m,m,m,m,m,r,n.y,m,m,m,m,m,!0,m,m,m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,q,n.w,m),!0,m,m,v,m,t,1,m,!1,m,m,s,A.O,m)],u)
l=n.z
k=l.length
if(k!==0&&n.Q!=null){v=B.a([],x.L)
for(p=0;p<k;++p){o=l[p]
v.push(new B.P(o,o))}l=A.c.H(j.a.a)
k=n.Q
k.toString
A.b.n(s,B.a([A.N,new C.wH(v,l,k,m)],u))}return B.u(s,A.u,m,A.d,A.e)}}
C.wH.prototype={
q(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=B.S(10),l=B.a5(A.I,-1,1),k=B.a([],x.p)
for(w=o.c,v=w.length,u=o.d,t=0;t<w.length;w.length===v||(0,B.m)(w),++t){s={}
r=w[t]
s.a=s.b=null
q=r.a
s.b=q
p=r.b
s.a=p
k.push(new B.bF(1,A.a2,new B.au(new C.bmE(s,o),new C.bmF(s,o),q,u===p,0.98,n),n))}return B.M(n,B.B(k,A.p,n,A.d,A.e,n),A.i,n,n,new B.K(A.X,n,l,m,n,n,A.t),n,n,n,n,A.iU,n,n,n)}}
C.pW.prototype={
q(d){var w=this,v=null,u=B.C(d,A.w,x.w).w.a.a<760,t=B.S(14),s=B.a5(A.V,-1,1),r=B.f(w.c,v,v,v,v,B.h(u?15:14,A.q,A.f).fq(13),v,v),q=B.f(w.d,v,v,v,v,B.h(u?28:32,A.J,A.j).Rl(A.A,1.15,-0.5),v,v)
r=B.a([r,A.ai,q,A.ai,B.f(w.e,v,v,v,v,B.h(u?15:14,A.q,A.f).fq(13),v,v)],x.p)
A.b.n(r,w.f)
return B.M(v,B.u(r,A.u,v,A.d,A.e),A.i,v,v,new B.K(A.n,v,s,t,v,v,A.t),v,v,v,v,D.t3,v,v,v)}}
C.iI.prototype={
q(d){var w=null,v=B.I(B.f(this.c,w,w,w,w,B.h(B.C(d,A.w,x.w).w.a.a<760?15:14,A.q,A.f).fq(13),w,w),1)
return B.B(B.a([v,A.aa,new B.bw(1,A.a0,B.f(this.d,w,w,w,w,B.h(this.e?16:14,A.o,A.j).dk(A.A),A.aV,w),w)],x.p),A.d6,w,A.d,A.e,A.a5)}}
C.G9.prototype={
T(){return"_CobTab."+this.b}}
C.aof.prototype={
HX(d,e){var w,v=e.a
if(v.length===0)return e
w=C.bPJ(v,this.a)
return new B.bp(w,B.o9(A.G,w.length),A.a9)}}
C.JE.prototype={
Z(){var w=$.af(),v=B.a([],x.n)
return new C.Rw(A.cJ,D.wG,new B.ak(new B.bp("200",A.an,A.a9),w),new B.ak(new B.bp("300",A.an,A.a9),w),new B.ak(new B.bp("8",A.an,A.a9),w),new B.ak(new B.bp("4,5",A.an,A.a9),w),new B.ak(new B.bp("18",A.an,A.a9),w),new B.ak(new B.bp("6,5",A.an,A.a9),w),new B.ak(new B.bp("2,5",A.an,A.a9),w),new B.ak(new B.bp("50",A.an,A.a9),w),new B.ak(new B.bp("40",A.an,A.a9),w),new B.ak(A.K,w),new B.ak(new B.bp("30",A.an,A.a9),w),v,new B.ak(new B.bp("1.200",A.an,A.a9),w),new B.ak(new B.bp("50",A.an,A.a9),w),new B.ak(A.K,w))}}
C.Rw.prototype={
aA(){var w,v,u
this.aP()
for(w=this.gXD(),v=this.gayg(),u=0;u<14;++u)w[u].a1(v)},
gXD(){var w=this
return B.a([w.y,w.z,w.Q,w.as,w.at,w.ax,w.ay,w.CW,w.cx,w.cy,w.db,w.fr,w.fx,w.fy],x.B)},
m(){var w,v,u
for(w=this.gXD(),v=0;v<14;++v){u=w[v]
u.O$=$.af()
u.G$=0}this.ar()},
ayh(){return this.v(new C.aZN())},
aDG(d){var w,v,u,t,s,r=B.a([],x.s)
for(w=J.a2(d);w.p();){v=w.gA()
u=J.aw(v)
if(u.gB(v)<2)continue
t=A.c.H(u.h(v,0))
s=A.c.H(u.h(v,1)).toLowerCase()
if((A.c.t(s,"distribuidor")||s==="spreader")&&!A.c.fD(t,"(inativa)"))r.push(t)}return r},
ala(d){var w,v
for(w=J.a2(d);w.p();){v=w.gA()
if(v.e!==this.w)continue
if(A.b.bO(v.f,new C.aZq()))return v}return null},
rw(d){var w,v,u,t,s,r,q,p,o=this
if(d!=null)for(w=d.f,v=w.length,u=o.w===A.bp,t=0;t<v;++t){s=w[t]
if(u&&s.c===A.vy){r=B.bO(o.ax.a.a,!1)
q=B.bO(o.ay.a.a,!1)
if(r==null||q==null)return null
return s.b*(1e4/(r*q))/1000}if(s.c===A.pt)return s.b}if(o.w===A.bp){p=B.bO(o.z.a.a,!1)
r=B.bO(o.ax.a.a,!1)
q=B.bO(o.ay.a.a,!1)
if(p==null||r==null||q==null)return null
return C.cab(p,q,r)}return B.bO(o.y.a.a,!1)},
gLz(){return B.bO(this.w===A.bp?this.as.a.a:this.Q.a.a,!1)},
gLB(){return B.bO(this.w===A.bp?this.ax.a.a:this.at.a.a,!1)},
zz(d){var w=this.rw(d),v=this.gLz(),u=this.gLB()
if(w==null||v==null||u==null)return null
return w*v*u/600},
ga1x(){var w=this.gLz(),v=this.gLB()
if(w==null||v==null)return null
return 600/(w*v)},
gaqg(){var w,v=this.dy
if(v.length!==0)return A.b.di(v,0,new C.aZM())/v.length
w=B.bO(this.cy.a.a,!1)
if(w==null)return null
return this.dx==="g"?w/1000:w},
Do(d){var w,v,u,t,s=this,r=s.zz(d),q=s.gaqg(),p=B.bO(s.db.a.a,!1),o=s.gLz(),n=s.gLB()
if(r==null||q==null||p==null||o==null||n==null)return null
w=q*(60/p)
v=(w-r)/r*100
u=Math.abs(v)
if(u<=5)t=D.y1
else t=u<=10?D.y2:D.y3
return new C.aQl(w,r,v,t,w*600/(o*n))},
q(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=x.w,a1=new B.d9(B.C(a4,A.w,a0).w.a.a<760),a2=B.C(a4,A.w,a0).w,a3=B.C(a4,A.w,a0).w.a.a>=900
a0=e.gY()
w=a0.L($.ii().$1("maquinario.maquinas"),x.y).gu()
v=e.aDG(w==null?A.cm:w)
if(!e.id&&v.length!==0){e.id=!0
$.al.ok$.push(new C.aZR(e,v))}u=e.go
if(u==null)u=v.length===0?d:A.b.gV(v)
t=e.ala(a0.L($.bG8(),x.U))
switch(e.x.a){case 0:a0=e.amF(a1,t)
break
case 1:a0=e.amu(a1,t)
break
case 2:a0=e.amy(a1,t,!a3)
break
default:a0=d}switch(e.x.a){case 0:s=e.zz(t)
r=e.rw(t)
q=e.ga1x()
p=s==null
o=p?"\u2014":B.aL(s,2)+"\xa0kg/\u2060min"
if(p||r==null)p="Informe dose, velocidade e largura."
else{p=B.a([B.aL(r,e.w===A.bp?1:0)+"\xa0kg/\u2060ha"],x.s)
if(q!=null)p.push(B.aL(q,1)+"\xa0min/\u2060ha")
p=A.b.an(p," \xb7 ")}p=new C.wu("Vaz\xe3o necess\xe1ria",o,p,A.cd,d)
break
case 1:p=e.amv(a1,t)
break
case 2:p=e.amz(a1,t)
break
default:p=d}n=!a3?e.an3(a1,t):d
m=a2.a.a<760?16:40
a2=a3?420:1/0
o=e.w
l=x.p
k=B.a([],l)
for(j=0;j<3;++j){i=D.agE[j]
k.push(new B.bF(1,A.a2,new B.au(new C.aZS(e,i),new C.aZT(e,i),i.c,e.x===i,0.99,d),d))}k=B.M(d,B.B(k,A.p,d,A.d,A.e,d),A.i,d,d,A.bF,d,d,d,d,new B.N(m,0,m,0),d,d,d)
h=B.a([],l)
if(u!=null){g=B.S(12)
f=B.a5(A.V,-1,1)
A.b.n(h,B.a([B.M(d,B.B(B.a([B.I(B.f6(B.b3(B.a([B.b3(d,d,d,d,d,d,d,d,d,B.h(13,A.r,A.f),"Distribuidor \xb7 "),B.b3(d,d,d,d,d,d,d,d,d,B.h(14,A.o,A.j),u)],x.R),d,d,d,d,d,d,d,d,d,d),1,A.H,d,d),1)],l),A.p,d,A.d,A.e,d),A.i,d,A.f7,new B.K(A.n,d,f,g,d,d,A.t),d,d,d,d,A.fe,d,d,d),A.R],l))}if(a3)h.push(B.B(B.a([B.I(a0,11),A.w9,B.I(p,9)],l),A.x,d,A.d,A.e,d))
else{a0=B.a([a0],l)
if(n==null)A.b.n(a0,B.a([A.aE,p],l))
A.b.n(h,a0)}a0=B.a([new B.ac(new B.N(m,6,m,6),new B.aK(A.B,d,d,new B.bt(new B.a6(0,a2,0,1/0),new C.JQ(o,new C.aZU(e),d),d),d),d),k,B.I(B.fX(new B.aK(A.ed,d,d,new B.bt(D.xv,B.u(h,A.u,d,A.d,A.e),d),d),d,new B.N(m,14,m,28),d,A.ah),1)],l)
if(n!=null)a0.push(n)
return B.jq(B.u(a0,A.u,d,A.d,A.e),A.n,!0)},
an3(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.x
if(l===D.wG){w=n.zz(e)
v=n.rw(e)
if(w==null||v==null)return m
u=n.ga1x()
l=B.a([B.aL(v,n.w===A.bp?1:0)+"\xa0kg/\u2060ha"],x.s)
if(u!=null)l.push(B.aL(u,1)+"\xa0min/\u2060ha")
t=A.b.an(l," \xb7 ")
return new C.Wd("Vaz\xe3o necess\xe1ria",B.aL(w,2)+"\xa0kg/\u2060min",t,"Calibrar",new C.aZL(n),m)}if(l===D.Us){s=B.bO(n.fr.a.a,!1)
v=n.rw(e)
if(s==null||v==null)return m
l=B.bO(n.fx.a.a,!0)
if(l==null)l=0
r=n.Do(e)
r=r==null?m:r.e
q=B.bO(n.fy.a.a,!1)
p=n.w===A.bp?B.bO(n.ax.a.a,!1):m
o=C.bEn(r,l,v,s,n.w===A.bp?B.bO(n.ay.a.a,!1):m,p,q)
l=B.a(["Carga \xfatil "+B.aL(o.a,0)+"\xa0kg"],x.s)
r=o.e
if(r!=null)l.push(B.aL(r,0)+" plantas")
r=o.z
if(r!=null){q=o.y
l.push(q!=null?B.c(o.x)+" cheias + "+B.aL(q,0)+"\xa0kg":B.aL(r,1)+" cargas")}r=o.d?y.b:"\xc1rea por carga cheia"
return new C.Wd(r,B.aL(o.b,2)+"\xa0ha",A.b.an(l," \xb7 "),m,m,m)}return m},
an2(d){var w=this,v=null,u=w.CW,t=B.bO(u.a.a,!1),s=w.cx,r=B.bO(s.a.a,!1),q=t!=null&&r!=null?t/r*3.6:v,p=B.S(12),o=B.a5(A.I,-1,1),n=x.p
s=B.a([B.B(B.a([B.I(B.f("Medir velocidade no campo",v,v,v,v,B.h(13,A.o,A.j),v,v),1),new B.au(new C.aZH(w),new C.aZI(),"Fechar medi\xe7\xe3o de velocidade",v,0.97,v)],n),A.p,v,A.d,A.e,v),A.N,B.B(B.a([B.I(C.m3(u,"50",!1,"Dist\xe2ncia",v,v,v,v,v,A.U,"m"),1),A.aj,B.I(C.m3(s,"40",!1,"Tempo",v,v,v,v,v,A.U,"s"),1)],n),A.p,v,A.d,A.e,v)],n)
if(q!=null)A.b.n(s,B.a([A.F,B.B(B.a([B.I(B.f("Velocidade: "+B.aL(q,1)+"\xa0km/\u2060h",v,v,v,v,B.h(14,A.o,A.j),v,v),1),new B.ah("Usar",new C.aZJ(w,d,q),A.ab,v,!1,v)],n),A.p,v,A.d,A.e,v)],n))
return B.M(v,B.u(s,A.u,v,A.d,A.e),A.i,v,v,new B.K(A.X,v,o,p,v,v,A.t),v,v,v,D.A_,A.hH,v,v,v)},
amF(d,e){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.w===A.bp,j=m.rw(e),i=k?m.as:m.Q,h=x.p,g=B.a([],h)
if(e!=null){w=B.S(14)
v=B.a5(A.V,-1,1)
u=B.a([B.f("Recomenda\xe7\xe3o do agr\xf4nomo \xb7 "+e.b,l,l,l,l,B.h(12,A.o,A.f),l,l),A.am,B.f(e.d,l,l,l,l,B.h(13,A.r,A.j),l,l),D.a3E],h)
for(t=e.f,s=t.length,r=x.d,q=0;q<t.length;t.length===s||(0,B.m)(t),++q){p=t[q]
o=B.bEG(p)
n=B.a([new B.aD("wght",600)],r)
u.push(B.f(p.a+" \xb7 "+o,l,l,l,l,new B.G(!0,A.j,l,"JaSans",l,l,14,A.o,l,0,l,l,1.45,l,l,l,l,l,l,l,l,l,l,A.A,n,l),l,l))}A.b.n(g,B.a([B.M(l,B.u(u,A.x,l,A.d,A.e),A.i,l,l,new B.K(A.n,l,v,w,l,l,A.t),l,l,l,l,A.cs,l,l,l),A.L],h))}else if(k){w=B.a([C.m3(m.z,"300",!1,"Dose por planta",l,l,l,l,new C.aZC(m),D.af0,"g/planta"),A.L,B.B(B.a([B.I(C.m3(m.ax,"6,5",!1,"Entre ruas",l,l,l,l,l,A.U,"m"),1),A.aa,B.I(C.m3(m.ay,"2,5",!1,"Entre plantas",l,l,l,l,l,A.U,"m"),1)],h),A.p,l,A.d,A.e,l)],h)
if(j!=null)A.b.n(w,B.a([A.Z,B.f("Equivale a "+(B.aL(j,1)+"\xa0kg/\u2060ha")+" no pomar",l,l,l,l,B.h(12.5,A.o,A.m),l,l)],h))
w.push(A.L)
A.b.n(g,w)}else A.b.n(g,B.a([C.m3(m.y,"200",!1,"Dose alvo",l,l,l,l,new C.aZD(m),D.agX,"kg/\u2060ha"),A.L],h))
w=k?"4,5":"8"
w=B.I(C.m3(i,w,!1,"Velocidade","Medir",D.u6,l,new C.aZE(m),l,A.U,"km/\u2060h"),1)
g.push(B.B(B.a([w,A.aa,B.I(k?C.m3(m.ax,"6,5",!1,"Largura (rua)",l,l,48,l,l,A.U,"m"):C.m3(m.at,"18",!1,"Largura de faixa",l,l,48,l,l,A.U,"m"),1)],h),A.bx,l,A.d,A.e,l))
if(m.ch)g.push(m.an2(i))
return B.u(g,A.u,l,A.d,A.e)},
amu(d,e){var w,v,u,t,s,r,q=this,p=null,o=q.zz(e),n=q.dy,m=n.length
if(m===0)w=p
else{m=A.b.di(n,0,new C.aZu())
v=n.length
w=m/v
m=v}m=m===0?"Coleta na balan\xe7a":"Pr\xf3xima coleta (m\xe9dia de "+m+")"
v=q.dx
if(o==null)u="4,5"
else{u=v==="g"
t=u?o*1000/2:o/2
t="Alvo: "+B.aL(t,u?0:2)
u=t}t=x.p
v=B.a([B.B(B.a([B.I(C.m3(q.cy,u,!1,m,p,p,p,p,p,A.U,v),1),A.S,new B.bw(1,A.a0,B.hr(A.Q,new B.ah("Somar coleta",new C.aZv(q),A.af,p,!1,p),A.bq),p)],t),A.bx,p,A.d,A.e,p),A.N,new C.Hp(D.aee,q.dx,new C.aZw(q),p)],t)
if(n.length!==0){m=B.a([],t)
for(s=0;s<n.length;s=r){r=s+1
m.push(new B.au(new C.aZx(q,s),new C.aZy(q,s),"Remover coleta "+r,p,0.97,p))}m=B.a([A.N,B.bk(A.a4,m,A.ap,6,6)],t)
if(w!=null)A.b.n(m,B.a([A.Z,B.f("M\xe9dia de "+n.length+" coletas: "+B.aL(w,2)+"\xa0kg",p,p,p,p,B.h(13,A.o,A.j),p,p)],t))
A.b.n(v,m)}v.push(A.L)
n=q.db
v.push(B.B(B.a([B.I(C.m3(n,"30",!0,"Tempo da coleta",p,p,p,p,p,A.U,"s"),1),A.aj,B.I(new C.Hp(D.Em,A.c.H(n.a.a),new C.aZz(q),p),2)],t),A.bx,p,A.d,A.e,p))
return B.u(v,A.u,p,A.d,A.e)},
amv(d,e){var w,v,u,t,s,r,q=this,p=null,o="Vaz\xe3o medida",n=q.zz(e),m=B.bO(q.db.a.a,!1),l=q.Do(e)
if(l==null){w=n==null
v=w?"\u2014":"Alvo "+(B.aL(n,2)+"\xa0kg/\u2060min")
u=x.p
t=B.a([],u)
if(!w&&m!=null)A.b.n(t,B.a([D.dD,new C.op("Esperado em "+B.aL(m,0)+"\xa0s",B.aL(n*(m/60),2)+"\xa0kg",!1,p)],u))
return new C.wu(o,v,"Digite o peso coletado para conferir o desvio (\xb15%).",t,p)}switch(l.d.a){case 0:w=D.aA3
break
case 1:w=new B.P(A.cj,l.c>0?"Acima de 5% \xb7 feche um pouco a comporta":"Abaixo de 5% \xb7 abra um pouco a comporta")
break
case 2:w=new B.P(A.a_,l.c>0?"Fora da margem \xb7 revise abertura ou velocidade":"Fora da margem \xb7 verifique comporta ou rota\xe7\xe3o")
break
default:w=p}s=w.a
r=w.b
w=q.dy.length
w=w>1?"Vaz\xe3o medida (m\xe9dia de "+w+" coletas)":o
v=x.p
return new C.wu(w,B.aL(l.a,2)+"\xa0kg/\u2060min","Desvio "+C.bPL(l.c)+" \xb7 alvo "+(B.aL(l.b,2)+"\xa0kg/\u2060min"),B.a([A.F,B.B(B.a([B.M(p,p,A.i,p,p,new B.K(s,p,p,p,p,p,A.c0),p,8,p,p,p,p,p,8),A.S,B.I(B.f(r,p,p,p,p,B.h(14,A.o,s),p,p),1)],v),A.p,p,A.d,A.e,p),D.dD,new C.op("Dose real aplicada (usada na Carga)",B.aL(l.e,1)+"\xa0kg/\u2060ha",!0,p)],v),p)},
amy(d,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.fr,h=B.bO(i.a.a,!1),g=k.rw(a0),f=k.fx,e=B.bO(f.a.a,!0)
if(e==null)e=0
w=k.Do(a0)
v=w==null?j:w.e
w=k.fy
u=B.bO(w.a.a,!1)
if(h!=null&&g!=null){t=k.w===A.bp?B.bO(k.ax.a.a,!1):j
s=C.bEn(v,e,g,h,k.w===A.bp?B.bO(k.ay.a.a,!1):j,t,u)}else s=j
t=x.p
w=B.a([C.m3(i,"1.200",!1,"Capacidade da ca\xe7amba",j,j,j,j,new C.aZA(k),D.aiF,"kg"),A.L,B.B(B.a([B.I(C.m3(f,"50",!0,"Sobra no fundo",j,j,j,j,j,A.U,"kg"),1),A.aa,B.I(C.m3(w,"16,4",!1,"\xc1rea do talh\xe3o (opcional)",j,j,j,j,j,A.U,"ha"),1)],t),A.p,j,A.d,A.e,j)],t)
if(v!=null)A.b.n(w,B.a([A.Z,B.f("Usando dose real da calibra\xe7\xe3o ("+(B.aL(v,1)+"\xa0kg/\u2060ha")+")",j,j,j,j,B.h(12,A.r,A.f),j,j)],t))
if(a1&&s!=null&&s.f!=null&&u!=null){i=B.S(14)
f=B.a5(A.V,-1,1)
r=k.w===A.bp?"Planejamento da quadra":"Planejamento do talh\xe3o"
r=B.f(r,j,j,j,j,B.h(13,A.o,A.j),j,j)
q=B.aL(u,1)
p=B.aL(s.c,1)
o=d.a
q=B.f(q+"\xa0ha \xd7 "+(p+"\xa0kg/\u2060ha"),j,j,j,j,B.h(o?15:14,A.q,A.f).fq(12),j,j)
p=s.f
p.toString
p=B.aL(p,0)
n=s.r
n.toString
n=B.aL(n,0)
m=s.w
m.toString
m=B.aL(m,0)
l=s.y
if(l!=null)l=B.c(s.x)+" cheias + "+B.aL(l,0)+"\xa0kg"
else{l=s.z
l.toString
l=B.aL(l,1)+" cargas"}l=B.a([r,A.am,q,D.nf,new C.op("Total necess\xe1rio",p+"\xa0kg",!0,j),A.N,new C.op("Faixa aceit\xe1vel (\xb15%)",n+" a "+m+"\xa0kg",!1,j),A.N,new C.op("Cargas necess\xe1rias",l,!0,j)],t)
if(e>0){r=B.aL(e,0)
q=B.aL(s.a,0)
A.b.n(l,B.a([A.Z,B.f("Descontando "+r+"\xa0kg de sobra ("+q+"\xa0kg \xfateis por carga).",j,j,j,j,B.h(o?15:14,A.q,A.f).fq(12),j,j)],t))}A.b.n(w,B.a([A.R,B.M(j,B.u(l,A.u,j,A.d,A.e),A.i,j,j,new B.K(A.n,j,f,i,j,j,A.t),j,j,j,j,A.cs,j,j,j)],t))}return B.u(w,A.u,j,A.d,A.e)},
amz(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=B.bO(l.fr.a.a,!1),i=l.rw(e)
if(j==null||i==null)return D.aPB
w=B.bO(l.fx.a.a,!0)
if(w==null)w=0
v=l.Do(e)
v=v==null?k:v.e
u=B.bO(l.fy.a.a,!1)
t=l.w===A.bp?B.bO(l.ax.a.a,!1):k
s=C.bEn(v,w,i,j,l.w===A.bp?B.bO(l.ay.a.a,!1):k,t,u)
w=s.d?y.b:"\xc1rea por carga cheia"
v=B.aL(s.b,2)
u=B.aL(s.a,0)
t=B.aL(s.c,1)
r=x.p
q=B.a([],r)
p=s.f
if(p!=null){p=B.aL(p,0)
o=s.r
o.toString
o=B.aL(o,0)
n=s.w
n.toString
n=B.aL(n,0)
m=s.y
if(m!=null)m=B.c(s.x)+" cheias + "+B.aL(m,0)+"\xa0kg"
else{m=s.z
m.toString
m=B.aL(m,1)+" cargas"}A.b.n(q,B.a([D.dD,new C.op("Total necess\xe1rio",p+"\xa0kg",!0,k),A.Z,new C.op("Faixa aceit\xe1vel (\xb15%)",o+" a "+n+"\xa0kg",!1,k),A.Z,new C.op("Cargas necess\xe1rias",m,!0,k)],r))}return new C.wu(w,v+"\xa0ha","Carga \xfatil "+u+"\xa0kg \xb7 "+(t+"\xa0kg/\u2060ha"),q,k)}}
C.aj9.prototype={
q(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=B.C(d,A.w,x.w).w,k=n.f,j=k!=null
if(j)w=48
else{v=n.x
w=v==null?0:v}v=n.c
u=x.p
t=B.a([B.I(B.f(v,1,A.H,m,m,B.h(l.a.a<760?13:12,A.r,A.f).lg(A.f,13),m,m),1)],u)
if(j&&n.w!=null){l=n.w
l.toString
t.push(new B.bw(1,A.a0,new B.au(l,new C.bep(n),k+" "+v,m,0.94,m),m))}l=B.B(t,A.p,m,A.d,A.e,m)
k=B.aX(m,w>0?0:5,m)
j=n.e
v=n.as
t=v?A.cy:A.b2
v=B.a([new B.y5(v?B.b_("[0-9.]",!0,!1):B.b_("[0-9.,]",!0,!1),!0,""),new C.aof(!v)],x.V)
s=B.h(17,A.o,A.j).dk(A.A)
r=B.h(14,A.q,A.f)
q=B.h(14,A.r,A.f)
s=B.a([new B.bt(new B.a6(0,1/0,w,1/0),l,m),k,B.l1(m,A.U,!1,j,m,B.kK(m,m,m,D.Aa,m,m,m,m,!0,new B.eD(4,B.S(10),A.ix),m,m,m,m,m,A.n,!0,m,m,m,m,new B.eD(4,B.S(10),A.iw),m,m,m,m,m,m,m,m,r,n.y,m,m,m,m,m,!0,m,m,m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,q,n.d,m),!0,m,m,v,m,t,1,m,!1,m,m,s,A.O,m)],u)
l=n.z
k=l.length
if(k!==0&&n.Q!=null){v=B.a([],x.L)
for(p=0;p<k;++p){o=l[p]
v.push(new B.P(o,o))}l=A.c.H(j.a.a)
k=n.Q
k.toString
A.b.n(s,B.a([A.N,new C.Hp(v,l,k,m)],u))}return B.u(s,A.u,m,A.d,A.e)}}
C.Hp.prototype={
q(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=B.S(10),l=B.a5(A.I,-1,1),k=B.a([],x.p)
for(w=o.c,v=w.length,u=o.d,t=0;t<w.length;w.length===v||(0,B.m)(w),++t){s={}
r=w[t]
s.a=s.b=null
q=r.a
s.b=q
p=r.b
s.a=p
k.push(new B.bF(1,A.a2,new B.au(new C.bmB(s,o),new C.bmC(s,o),q,u===p,0.98,n),n))}return B.M(n,B.B(k,A.p,n,A.d,A.e,n),A.i,n,n,new B.K(A.X,n,l,m,n,n,A.t),n,n,n,n,A.iU,n,n,n)}}
C.Wd.prototype={
q(d){var w=this,v=null,u=B.C(d,A.w,x.w).w.a.a<760,t=x.p,s=B.a([B.f(w.c,1,A.H,v,v,B.h(u?15:14,A.q,A.f).fq(12),v,v),B.hr(A.B,B.f(w.d,1,v,v,v,B.h(20,A.J,A.j).dk(A.A),v,v),A.bq)],t),r=w.e
if(r.length!==0)s.push(B.f(r,1,A.H,v,v,B.h(u?15:14,A.q,A.f).fq(12),v,v))
u=B.a([B.I(B.u(s,A.x,v,A.d,A.v),1)],t)
s=w.f
if(s!=null&&w.r!=null)A.b.n(u,B.a([A.aa,new B.ah(s,w.r,A.ab,v,!1,v)],t))
return B.M(v,B.B(u,A.p,v,A.d,A.e,v),A.i,v,v,D.xB,v,v,v,v,A.nk,v,v,v)}}
C.wu.prototype={
q(d){var w=this,v=null,u=B.C(d,A.w,x.w).w.a.a<760,t=B.S(14),s=B.a5(A.V,-1,1),r=B.f(w.c,v,v,v,v,B.h(u?15:14,A.q,A.f).fq(13),v,v),q=B.f(w.d,v,v,v,v,B.h(u?28:32,A.J,A.j).Rl(A.A,1.15,-0.5),v,v)
r=B.a([r,A.ai,q,A.ai,B.f(w.e,v,v,v,v,B.h(u?15:14,A.q,A.f).fq(13),v,v)],x.p)
A.b.n(r,w.f)
return B.M(v,B.u(r,A.u,v,A.d,A.e),A.i,v,v,new B.K(A.n,v,s,t,v,v,A.t),v,v,v,v,D.t3,v,v,v)}}
C.op.prototype={
q(d){var w=null,v=B.I(B.f(this.c,w,w,w,w,B.h(B.C(d,A.w,x.w).w.a.a<760?15:14,A.q,A.f).fq(13),w,w),1)
return B.B(B.a([v,A.aa,new B.bw(1,A.a0,B.f(this.d,w,w,w,w,B.h(this.e?16:14,A.o,A.j).dk(A.A),A.aV,w),w)],x.p),A.d6,w,A.d,A.e,A.a5)}}
C.aje.prototype={
T(){return"_OperacaoTipo."+this.b}}
C.v8.prototype={
Z(){return new C.ajf()}}
C.ajf.prototype={
q(d){var w,v=this,u=null,t=v.d
if(t!=null){w=B.C(d,A.w,x.w).w.a.a<760?16:40
return B.jq(B.u(B.a([new B.ac(new B.N(w,4,w,2),new B.aK(A.B,u,u,new B.au(new C.bfe(v),new C.bff(t),"Voltar para Opera\xe7\xf5es",u,0.98,u),u),u),B.I(t===D.wS?D.ZB:D.ZR,1)],x.p),A.u,u,A.d,A.e),A.n,!0)}w=B.C(d,A.w,x.w).w.a.a<760?16:40
return B.jq(B.fX(new B.aK(A.ed,u,u,new B.bt(D.WX,B.u(B.a([new C.U7(A.dW,"Vaz\xe3o","Pulveriza\xe7\xe3o, L/ha, bicos e press\xe3o",new C.bfg(v),u),A.L,new C.U7(D.a74,"Cobertura","Aduba\xe7\xe3o a lan\xe7o, kg/ha e g/planta",new C.bfh(v),u)],x.p),A.u,u,A.d,A.e),u),u),u,new B.N(w,16,w,28),u,A.ah),A.n,!0)}}
C.U7.prototype={
q(d){var w=this
return new B.au(w.f,new C.bfa(w),w.d+". "+w.e,null,0.99,null)}}
var z=a.updateTypes(["~()","~(wi)"])
C.bup.prototype={
$1(d){var w=d.L($.bG7(),x.F).gu()
return w==null?A.G7:w},
$S:1086}
C.byD.prototype={
$1(d){var w=d.L($.bGx(),x.K).gu()
return w==null?A.Nw:w},
$S:1087}
C.aYO.prototype={
$0(){},
$S:0}
C.aY7.prototype={
$0(){var w,v=this.a,u=this.b,t=u.a
v.RG=t
w=u.b
v.w=w
t=v.R8.h(0,t)
if(t==null)t="200"
v.p1.sb_(t)
if(w===A.bp){t=u.c
if(t!=null)v.p3.sb_(B.aL(t,0))
u=u.f
if(u!=null)v.ch.sb_(B.c(u))}else{v.Q.sb_(""+u.d)
t=u.c
if(t!=null)v.ok.sb_(B.aL(t,0))
u=u.e
if(u!=null)v.as.sb_(B.c(u))}},
$S:0}
C.aYN.prototype={
$2(d,e){return d+e},
$S:49}
C.aYR.prototype={
$1(d){var w,v,u,t,s,r,q,p=null
B.C(d,A.w,x.w).toString
w=B.a([B.f("Escolher pulverizador",p,p,p,p,B.h(11,A.o,A.f).eG(0.6),p,p),A.N],x.p)
for(v=this.b,u=v.length,t=this.a,s=0;s<v.length;v.length===u||(0,B.m)(v),++s){r=v[s]
q=r.a
w.push(new B.au(new C.aYP(t,d,r),new C.aYQ(t,r),q,t.RG===q,0.97,p))}return B.i1(!0,new B.ac(D.a4O,B.u(w,A.u,p,A.d,A.v),p),A.aI,!0)},
$S:119}
C.aYP.prototype={
$0(){B.cl(this.b,!1).bQ()
this.a.LL(this.c)},
$S:0}
C.aYQ.prototype={
$3(d,e,f){var w,v,u=null,t=this.a,s=this.b,r=s.a
if(t.RG===r)w=A.X
else w=e?A.X:A.n
v=B.S(10)
s=s.c
s=s!=null?r+" \xb7 "+B.aL(s,0)+"\xa0L":r
s=B.a([B.I(B.f(s,u,u,u,u,B.h(15,t.RG===r?A.o:A.q,A.j),u,u),1)],x.p)
if(t.RG===r)s.push(D.a8l)
return B.M(u,B.B(s,A.p,u,A.d,A.e,u),A.i,u,A.f7,new B.K(w,u,u,v,u,u,A.t),u,u,u,u,A.dU,u,u,u)},
$C:"$3",
$R:3,
$S:9}
C.aYU.prototype={
$1(d){var w=this.a
if(w.c!=null)w.LL(A.b.gV(this.b))},
$S:4}
C.aYX.prototype={
$1(d){var w,v,u=this.b,t=u.length,s=0
for(;;){if(!(s<t)){w=null
break}v=u[s]
if(v.b===d){w=v
break}++s}u=this.a
if(w!=null)u.LL(w)
else u.v(new C.aYS(u,d))},
$S:257}
C.aYS.prototype={
$0(){var w=this.a
w.w=this.b
w.RG=null},
$S:0}
C.aYV.prototype={
$1(d){var w=this.a
return w.v(new C.aYT(w,d))},
$S:z+1}
C.aYT.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.aYW.prototype={
$0(){return this.a.aAB(this.b,this.c)},
$S:0}
C.aYv.prototype={
$0(){var w=this.a
return w.v(new C.aYu(w))},
$S:0}
C.aYu.prototype={
$0(){return this.a.x=D.wF},
$S:0}
C.aYw.prototype={
$0(){var w=this.a
return w.v(new C.aYt(w))},
$S:0}
C.aYt.prototype={
$0(){return this.a.x=D.wF},
$S:0}
C.aYK.prototype={
$0(){var w=this.a
return w.v(new C.aYJ(w))},
$S:0}
C.aYJ.prototype={
$0(){return this.a.dx=!1},
$S:0}
C.aYL.prototype={
$3(d,e,f){return D.O7},
$C:"$3",
$R:3,
$S:81}
C.aYM.prototype={
$0(){this.b.sb_(B.aL(this.c,1))
var w=this.a
w.v(new C.aYI(w))},
$S:0}
C.aYI.prototype={
$0(){return this.a.dx=!1},
$S:0}
C.aYn.prototype={
$1(d){this.a.y.sb_(d)
return d},
$S:2}
C.aYo.prototype={
$0(){var w=this.a
return w.v(new C.aYm(w))},
$S:0}
C.aYm.prototype={
$0(){var w=this.a
return w.dx=!w.dx},
$S:0}
C.aYp.prototype={
$1(d){this.a.Q.sb_(d)
return d},
$S:2}
C.aYz.prototype={
$1(d){this.a.at.sb_(d)
return d},
$S:2}
C.aYA.prototype={
$0(){var w=this.a
return w.v(new C.aYy(w))},
$S:0}
C.aYy.prototype={
$0(){var w=this.a
return w.db=!w.db},
$S:0}
C.aYB.prototype={
$3(d,e,f){var w=null,v=B.I(B.f("Volume de calda sugerido (pela copa)",w,w,w,w,B.h(13,A.o,A.j),w,w),1)
return B.M(w,B.B(B.a([v,B.bE(this.a.db?A.tU:A.j5,A.f,w,w,w,20)],x.p),A.p,w,A.d,A.e,w),A.i,w,A.f7,w,w,w,w,w,A.fe,w,w,w)},
$C:"$3",
$R:3,
$S:9}
C.aYC.prototype={
$0(){this.a.at.sb_(B.aL(this.b.b,0))},
$S:0}
C.aYD.prototype={
$0(){var w=this.a
return w.v(new C.aYx(w))},
$S:0}
C.aYx.prototype={
$0(){var w=this.a
return w.dx=!w.dx},
$S:0}
C.aYE.prototype={
$1(d){this.a.ch.sb_(d)
return d},
$S:2}
C.aYd.prototype={
$2(d,e){return d+e},
$S:49}
C.aYe.prototype={
$0(){var w=this.a,v=B.bO(w.fx.a.a,!1)
if(v==null)return
w.v(new C.aYc(w,v))},
$S:0}
C.aYc.prototype={
$0(){var w=this.a
w.k4.push(this.b)
w.fx.dB(A.bv)},
$S:0}
C.aYf.prototype={
$0(){var w=this.a
return w.v(new C.aYb(w,this.b))},
$S:0}
C.aYb.prototype={
$0(){return A.b.hc(this.a.k4,this.b)},
$S:0}
C.aYg.prototype={
$3(d,e,f){var w=null,v=B.S(8),u=B.a5(A.V,-1,1),t=this.b
return B.M(w,B.B(B.a([B.f("B"+(t+1)+": "+B.aL(this.a.k4[t],0)+"\xa0mL",w,w,w,w,B.h(12,A.r,A.j),w,w),A.bc,D.Br],x.p),A.p,w,A.d,A.v,w),A.i,w,w,new B.K(A.X,w,u,v,w,w,A.t),w,w,w,w,A.iO,w,w,w)},
$C:"$3",
$R:3,
$S:9}
C.aYh.prototype={
$1(d){this.a.fy.sb_(d)
return d},
$S:2}
C.aYi.prototype={
$1(d){var w=this.a
return w.v(new C.aYa(w,d))},
$S:2}
C.aYa.prototype={
$0(){return this.a.k1=this.b},
$S:0}
C.aYj.prototype={
$0(){var w=this.a
return w.v(new C.aY9(w))},
$S:0}
C.aY9.prototype={
$0(){var w=this.a
return w.k3=!w.k3},
$S:0}
C.aYk.prototype={
$3(d,e,f){var w=null,v=this.a,u=B.I(B.f("Toler\xe2ncia \xb1"+A.h.am(v.k2)+"% \xb7 op\xe7\xf5es avan\xe7adas",w,w,w,w,B.h(13,A.r,A.f),w,w),1)
return B.M(w,B.B(B.a([u,B.bE(v.k3?A.tU:A.j5,A.f,w,w,w,18)],x.p),A.p,w,A.d,A.e,w),A.i,w,A.fD,w,w,w,w,w,A.iR,w,w,w)},
$C:"$3",
$R:3,
$S:9}
C.aYl.prototype={
$1(d){var w=this.a
return w.v(new C.aY8(w,d))},
$S:2}
C.aY8.prototype={
$0(){return this.a.k2=B.tv(this.b)},
$S:0}
C.aYr.prototype={
$1(d){this.a.ok.sb_(d)
return d},
$S:2}
C.aYs.prototype={
$1(d){var w=this.a
return w.v(new C.aYq(w,d))},
$S:2}
C.aYq.prototype={
$0(){return this.a.rx=this.b},
$S:0}
C.aYG.prototype={
$1(d){this.a.p3.sb_(d)
return d},
$S:2}
C.aYH.prototype={
$1(d){var w=this.a
return w.v(new C.aYF(w,d))},
$S:2}
C.aYF.prototype={
$0(){return this.a.rx=this.b},
$S:0}
C.aUX.prototype={
$0(){return this.a.e.$1(this.b.a)},
$S:0}
C.aUY.prototype={
$3(d,e,f){var w,v,u,t,s=null,r=this.b,q=r.a===this.a.c.a
if(q)w=A.X
else w=e?A.X:A.n
v=B.S(8)
u=q?A.m:A.V
u=B.a5(u,-1,q?1.5:1)
t=q?A.o:A.r
return B.M(s,B.f(r.d,s,s,s,s,B.h(12,t,q?A.j:A.f),s,s),A.i,s,s,new B.K(w,s,u,v,s,s,A.t),s,s,s,s,A.iO,s,s,s)},
$C:"$3",
$R:3,
$S:9}
C.av2.prototype={
$0(){return this.a.d.$1(this.b)},
$S:0}
C.av3.prototype={
$3(d,e,f){var w,v,u,t,s=null,r=this.b,q=this.a.c===r,p=q?A.j:A.f
if(q)w=A.n
else w=e?A.av:A.n.aH(0)
v=B.S(8)
if(f)u=A.m
else u=q?A.V:A.V.aH(0)
u=B.a5(u,-1,1)
t=B.a([],x.p)
r=r===A.cJ
if(r)t.push(new C.apl(p,s))
else t.push(new C.ajg(p,s))
t.push(A.eA)
r=r?"Lavoura":"Pomar"
t.push(new B.bw(1,A.a0,B.f(r,1,A.H,s,s,B.h(14,q?A.o:A.r,p),s,s),s))
return B.M(A.Q,B.B(t,A.p,s,A.cu,A.v,s),A.i,s,A.fD,new B.K(w,s,u,v,s,s,A.t),s,s,s,s,A.iV,s,s,s)},
$C:"$3",
$R:3,
$S:9}
C.bdT.prototype={
$0(){return this.a.d.$1(this.b)},
$S:0}
C.bdU.prototype={
$3(d,e,f){var w=null,v=this.b,u=this.a.c===v,t=u?A.m:A.aq,s=u?A.o:A.r
if(u)u=A.j
else u=e?A.j:A.f
return B.M(A.Q,B.f(v.c,1,A.H,w,w,B.h(15,s,u),w,w),A.i,w,A.qG,new B.K(w,w,new B.dr(A.C,A.C,new B.bl(t,2.5,A.a7,-1),A.C),w,w,w,A.t),w,w,w,w,w,w,w,w)},
$C:"$3",
$R:3,
$S:9}
C.bnS.prototype={
$0(){},
$S:0}
C.bnT.prototype={
$3(d,e,f){var w,v,u=null,t=e&&this.a.d?A.X:A.n,s=B.S(12),r=f?A.m:A.V
r=B.a5(r,-1,f?1.5:1)
w=x.p
v=B.a([B.I(B.f6(B.b3(B.a([B.b3(u,u,u,u,u,u,u,u,u,B.h(13,A.r,A.f),"Pulverizador \xb7 "),B.b3(u,u,u,u,u,u,u,u,u,B.h(14,A.o,A.j),this.b)],x.R),u,u,u,u,u,u,u,u,u,u),1,A.H,u,u),1)],w)
if(this.a.d)A.b.n(v,B.a([A.aU,A.ud],w))
return B.M(u,B.B(v,A.p,u,A.d,A.e,u),A.i,u,A.f7,new B.K(t,u,r,s,u,u,A.t),u,u,u,u,A.fe,u,u,u)},
$C:"$3",
$R:3,
$S:9}
C.b43.prototype={
$3(d,e,f){var w,v,u,t,s=null,r=e||f?D.zm:A.ak,q=B.S(8),p=f?A.m:A.m.aH(0.45)
p=B.a5(p,-1,f?1.5:1)
w=x.p
v=B.a([],w)
u=this.a
t=u.e
if(t!=null)A.b.n(v,B.a([B.bE(t,A.m,s,s,s,14),A.bc],w))
w=u.d
w.toString
v.push(B.f(w,s,s,s,s,B.h(12.5,A.o,e?A.cC:A.m),s,s))
return new B.bt(A.mw,new B.aK(A.bg,1,s,B.hr(A.Q,B.M(s,B.B(v,A.p,s,A.d,A.v,s),A.i,s,s,new B.K(r,s,p,q,s,s,A.t),s,s,s,s,D.Ak,s,s,s),A.bq),s),s)},
$C:"$3",
$R:3,
$S:189}
C.bmE.prototype={
$0(){return this.b.e.$1(this.a.a)},
$S:0}
C.bmF.prototype={
$3(d,e,f){var w,v,u,t,s=null,r=this.a,q=this.b.d===r.a
if(q)w=A.n
else w=e?A.av:A.n.aH(0)
v=B.S(7)
if(f)u=A.m
else u=q?A.V:A.V.aH(0)
u=B.a5(u,-1,1)
r=r.b
t=q?A.o:A.r
return B.M(A.Q,B.f(r,1,A.H,s,s,B.h(13,t,q?A.j:A.f),s,s),A.i,s,A.mx,new B.K(w,s,u,v,s,s,A.t),s,s,s,s,A.fI,s,s,s)},
$C:"$3",
$R:3,
$S:9}
C.aZN.prototype={
$0(){},
$S:0}
C.aZq.prototype={
$1(d){var w=d.c
return w===A.pt||w===A.vy},
$S:1089}
C.aZM.prototype={
$2(d,e){return d+e},
$S:49}
C.aZR.prototype={
$1(d){var w=this.a
if(w.c!=null)w.v(new C.aZQ(w,this.b))},
$S:4}
C.aZQ.prototype={
$0(){return this.a.go=A.b.gV(this.b)},
$S:0}
C.aZU.prototype={
$1(d){var w=this.a
return w.v(new C.aZO(w,d))},
$S:257}
C.aZO.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.aZS.prototype={
$0(){var w=this.a
return w.v(new C.aZP(w,this.b))},
$S:0}
C.aZP.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.aZT.prototype={
$3(d,e,f){var w=null,v=this.b,u=this.a.x===v,t=u?A.m:A.aq,s=u?A.o:A.r
if(u)u=A.j
else u=e?A.j:A.f
return B.M(A.Q,B.f(v.c,1,A.H,w,w,B.h(15,s,u),w,w),A.i,w,A.qG,new B.K(w,w,new B.dr(A.C,A.C,new B.bl(t,2.5,A.a7,-1),A.C),w,w,w,A.t),w,w,w,w,w,w,w,w)},
$C:"$3",
$R:3,
$S:9}
C.aZL.prototype={
$0(){var w=this.a
return w.v(new C.aZK(w))},
$S:0}
C.aZK.prototype={
$0(){return this.a.x=D.Ut},
$S:0}
C.aZH.prototype={
$0(){var w=this.a
return w.v(new C.aZG(w))},
$S:0}
C.aZG.prototype={
$0(){return this.a.ch=!1},
$S:0}
C.aZI.prototype={
$3(d,e,f){return D.O7},
$C:"$3",
$R:3,
$S:81}
C.aZJ.prototype={
$0(){this.b.sb_(B.aL(this.c,1))
var w=this.a
w.v(new C.aZF(w))},
$S:0}
C.aZF.prototype={
$0(){return this.a.ch=!1},
$S:0}
C.aZC.prototype={
$1(d){this.a.z.sb_(d)
return d},
$S:2}
C.aZD.prototype={
$1(d){this.a.y.sb_(d)
return d},
$S:2}
C.aZE.prototype={
$0(){var w=this.a
return w.v(new C.aZB(w))},
$S:0}
C.aZB.prototype={
$0(){var w=this.a
return w.ch=!w.ch},
$S:0}
C.aZu.prototype={
$2(d,e){return d+e},
$S:49}
C.aZv.prototype={
$0(){var w=this.a,v=B.bO(w.cy.a.a,!1)
if(v==null)return
w.v(new C.aZt(w,v))},
$S:0}
C.aZt.prototype={
$0(){var w=this.a,v=this.b
if(w.dx==="g")v/=1000
w.dy.push(v)
w.cy.dB(A.bv)},
$S:0}
C.aZw.prototype={
$1(d){var w=this.a
return w.v(new C.aZs(w,d))},
$S:2}
C.aZs.prototype={
$0(){return this.a.dx=this.b},
$S:0}
C.aZx.prototype={
$0(){var w=this.a
return w.v(new C.aZr(w,this.b))},
$S:0}
C.aZr.prototype={
$0(){return A.b.hc(this.a.dy,this.b)},
$S:0}
C.aZy.prototype={
$3(d,e,f){var w=null,v=B.S(8),u=B.a5(A.V,-1,1),t=this.b
return B.M(w,B.B(B.a([B.f("C"+(t+1)+": "+B.aL(this.a.dy[t],2)+"\xa0kg",w,w,w,w,B.h(12,A.r,A.j),w,w),A.bc,D.Br],x.p),A.p,w,A.d,A.v,w),A.i,w,w,new B.K(A.X,w,u,v,w,w,A.t),w,w,w,w,A.iO,w,w,w)},
$C:"$3",
$R:3,
$S:9}
C.aZz.prototype={
$1(d){this.a.db.sb_(d)
return d},
$S:2}
C.aZA.prototype={
$1(d){this.a.fr.sb_(d)
return d},
$S:2}
C.bep.prototype={
$3(d,e,f){var w,v,u,t,s=null,r=e||f?D.zm:A.ak,q=B.S(8),p=f?A.m:A.m.aH(0.45)
p=B.a5(p,-1,f?1.5:1)
w=x.p
v=B.a([],w)
u=this.a
t=u.r
if(t!=null)A.b.n(v,B.a([B.bE(t,A.m,s,s,s,14),A.bc],w))
w=u.f
w.toString
v.push(B.f(w,s,s,s,s,B.h(12.5,A.o,e?A.cC:A.m),s,s))
return new B.bt(A.mw,new B.aK(A.bg,1,s,B.hr(A.Q,B.M(s,B.B(v,A.p,s,A.d,A.v,s),A.i,s,s,new B.K(r,s,p,q,s,s,A.t),s,s,s,s,D.Ak,s,s,s),A.bq),s),s)},
$C:"$3",
$R:3,
$S:189}
C.bmB.prototype={
$0(){return this.b.e.$1(this.a.a)},
$S:0}
C.bmC.prototype={
$3(d,e,f){var w,v,u,t,s=null,r=this.a,q=this.b.d===r.a
if(q)w=A.n
else w=e?A.av:A.n.aH(0)
v=B.S(7)
if(f)u=A.m
else u=q?A.V:A.V.aH(0)
u=B.a5(u,-1,1)
r=r.b
t=q?A.o:A.r
return B.M(A.Q,B.f(r,1,A.H,s,s,B.h(13,t,q?A.j:A.f),s,s),A.i,s,A.mx,new B.K(w,s,u,v,s,s,A.t),s,s,s,s,A.fI,s,s,s)},
$C:"$3",
$R:3,
$S:9}
C.bfe.prototype={
$0(){var w=this.a
return w.v(new C.bfd(w))},
$S:0}
C.bfd.prototype={
$0(){return this.a.d=null},
$S:0}
C.bff.prototype={
$3(d,e,f){var w=null,v=B.bE(A.B1,e?A.j:A.f,w,w,w,20),u=this.a===D.wS?"Vaz\xe3o":"Cobertura"
return B.M(w,B.B(B.a([v,A.h3,new B.bw(1,A.a0,B.f("Opera\xe7\xf5es \xb7 "+u,1,A.H,w,w,B.h(13,A.o,e?A.j:A.f),w,w),w)],x.p),A.p,w,A.d,A.v,w),A.i,w,A.f6,w,w,w,w,w,A.t5,w,w,w)},
$C:"$3",
$R:3,
$S:9}
C.bfg.prototype={
$0(){var w=this.a
return w.v(new C.bfc(w))},
$S:0}
C.bfc.prototype={
$0(){return this.a.d=D.wS},
$S:0}
C.bfh.prototype={
$0(){var w=this.a
return w.v(new C.bfb(w))},
$S:0}
C.bfb.prototype={
$0(){return this.a.d=D.aQA},
$S:0}
C.bfa.prototype={
$3(d,e,f){var w,v,u,t=null,s=e?A.X:A.n,r=B.S(14),q=f?A.m:A.V
q=B.a5(q,-1,f?1.5:1)
w=B.S(11)
v=this.a
u=x.p
return B.M(t,B.B(B.a([B.M(t,B.bE(v.c,A.m,t,t,t,22),A.i,t,t,new B.K(A.ak,t,t,w,t,t,A.t),t,44,t,t,t,t,t,44),A.cI,B.I(B.u(B.a([B.f(v.d,t,t,t,t,B.h(17,A.o,A.j),t,t),A.am,B.f(v.e,t,t,t,t,B.h(13,A.q,A.f),t,t)],u),A.x,t,A.d,A.v),1),A.S,D.a8G],u),A.p,t,A.d,A.e,t),A.i,t,D.WM,new B.K(s,t,q,r,t,t,A.t),t,t,t,t,D.t3,t,t,t)},
$C:"$3",
$R:3,
$S:9};(function installTearOffs(){var w=a._instance_0u
w(C.Rl.prototype,"gano","anp",0)
w(C.Rw.prototype,"gayg","ayh",0)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(B.J,[C.aI5,C.au0,C.mt,C.aHF,C.atQ,C.aSF,C.Ef,C.o0,C.aQl,C.aQm])
w(B.Ss,[C.Je,C.Nw,C.wi,C.G9,C.aje])
w(B.jS,[C.bup,C.byD,C.aYR,C.aYQ,C.aYU,C.aYX,C.aYV,C.aYL,C.aYn,C.aYp,C.aYz,C.aYB,C.aYE,C.aYg,C.aYh,C.aYi,C.aYk,C.aYl,C.aYr,C.aYs,C.aYG,C.aYH,C.aUY,C.av3,C.bdU,C.bnT,C.b43,C.bmF,C.aZq,C.aZR,C.aZU,C.aZT,C.aZI,C.aZC,C.aZD,C.aZw,C.aZy,C.aZz,C.aZA,C.bep,C.bmC,C.bff,C.bfa])
w(B.lT,[C.aog,C.aof])
w(B.lp,[C.Jd,C.JE])
w(B.mj,[C.Rl,C.Rw])
w(B.nm,[C.aYO,C.aY7,C.aYP,C.aYS,C.aYT,C.aYW,C.aYv,C.aYu,C.aYw,C.aYt,C.aYK,C.aYJ,C.aYM,C.aYI,C.aYo,C.aYm,C.aYA,C.aYy,C.aYC,C.aYD,C.aYx,C.aYe,C.aYc,C.aYf,C.aYb,C.aYa,C.aYj,C.aY9,C.aY8,C.aYq,C.aYF,C.aUX,C.av2,C.bdT,C.bnS,C.bmE,C.aZN,C.aZQ,C.aZO,C.aZS,C.aZP,C.aZL,C.aZK,C.aZH,C.aZG,C.aZJ,C.aZF,C.aZE,C.aZB,C.aZv,C.aZt,C.aZs,C.aZx,C.aZr,C.bmB,C.bfe,C.bfd,C.bfg,C.bfc,C.bfh,C.bfb])
w(B.nn,[C.aYN,C.aYd,C.aZM,C.aZu])
w(B.F,[C.Sx,C.QP,C.akD,C.apl,C.ajg,C.JQ,C.aiG,C.ani,C.U2,C.anf,C.ag7,C.wH,C.pW,C.iI,C.aj9,C.Hp,C.Wd,C.wu,C.op,C.U7])
w(B.xN,[C.apm,C.ajh])
v(C.v8,B.Z)
v(C.ajf,B.a7)})()
B.Bk(b.typeUniverse,JSON.parse('{"Jd":{"Z":[],"e":[]},"aog":{"lT":[]},"Rl":{"a7":["Jd"]},"Sx":{"F":[],"e":[]},"QP":{"F":[],"e":[]},"akD":{"F":[],"e":[]},"apl":{"F":[],"e":[]},"apm":{"ax":[]},"ajg":{"F":[],"e":[]},"ajh":{"ax":[]},"JQ":{"F":[],"e":[]},"aiG":{"F":[],"e":[]},"ani":{"F":[],"e":[]},"U2":{"F":[],"e":[]},"anf":{"F":[],"e":[]},"ag7":{"F":[],"e":[]},"wH":{"F":[],"e":[]},"pW":{"F":[],"e":[]},"iI":{"F":[],"e":[]},"JE":{"Z":[],"e":[]},"aof":{"lT":[]},"Rw":{"a7":["JE"]},"aj9":{"F":[],"e":[]},"Hp":{"F":[],"e":[]},"Wd":{"F":[],"e":[]},"wu":{"F":[],"e":[]},"op":{"F":[],"e":[]},"v8":{"Z":[],"e":[]},"ajf":{"a7":["v8"]},"U7":{"F":[],"e":[]}}'))
var y={b:"\xc1rea por carga \xb7 usando dose real da calibra\xe7\xe3o",f:"\xc1rea por tanque \xb7 usando taxa real da calibra\xe7\xe3o"}
var x=(function rtii(){var w=B.ap
return{F:w("bI<r<jR>>"),y:w("bI<r<r<b>>>"),K:w("bI<at<b,k4>>"),S:w("t<jR>"),d:w("t<aD>"),R:w("t<fE>"),v:w("t<dS>"),L:w("t<+(b,b)>"),G:w("t<o0>"),s:w("t<b>"),B:w("t<ak>"),V:w("t<lT>"),p:w("t<e>"),n:w("t<L>"),U:w("r<jR>"),P:w("at<b,k4>"),w:w("hW"),N:w("b"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.WM=new B.a6(0,1/0,84,1/0)
D.xv=new B.a6(0,1000,0,1/0)
D.WX=new B.a6(0,680,0,1/0)
D.Ws=new B.dr(A.ix,A.C,A.C,A.C)
D.xB=new B.K(A.n,null,D.Ws,null,null,null,A.t)
D.ZB=new C.Jd(null)
D.y1=new C.Je(0,"ok")
D.y2=new C.Je(1,"warning")
D.y3=new C.Je(2,"outOfRange")
D.ZR=new C.JE(null)
D.zm=new B.p(1,0.8392156862745098,0.9215686274509803,0.8509803921568627,A.k)
D.dD=new B.il(20,null,A.I,null)
D.nf=new B.il(18,null,A.I,null)
D.a3E=new B.il(16,null,A.I,null)
D.A_=new B.N(0,8,0,0)
D.A8=new B.N(14,0,14,14)
D.Aa=new B.N(14,13,14,13)
D.a4O=new B.N(16,0,16,16)
D.t3=new B.N(18,18,18,18)
D.Ak=new B.N(9,5,9,5)
D.a74=new B.aj(61647,"MaterialIcons",null,!1)
D.u6=new B.aj(62538,"MaterialIcons",null,!1)
D.Br=new B.bg(A.em,14,A.f,null,null,null)
D.a8l=new B.bg(A.j4,18,A.m,null,null,null)
D.a8G=new B.bg(A.fg,22,A.f,null,null,null)
D.acK=w(["80","100","150","200"],x.s)
D.ae9=w(["12","20","30","40"],x.s)
D.aB0=new B.P("Quilos (kg)","kg")
D.aB8=new B.P("Gramas (g)","g")
D.aee=w([D.aB0,D.aB8],x.L)
D.af0=w(["150","250","300","500"],x.s)
D.agx=w(["600","2.000","3.000","4.000"],x.s)
D.wG=new C.G9("Dosagem",0,"dosagem")
D.Ut=new C.G9("Calibra\xe7\xe3o",1,"calibracao")
D.Us=new C.G9("Carga",2,"carga")
D.agE=w([D.wG,D.Ut,D.Us],B.ap("t<G9>"))
D.agX=w(["100","150","200","300"],x.s)
D.ayL=new B.P("15 s","15")
D.ayV=new B.P("30 s","30")
D.ayH=new B.P("60 s","60")
D.Em=w([D.ayL,D.ayV,D.ayH],x.L)
D.aiF=w(["600","1.200","2.000","3.000"],x.s)
D.aiH=w([A.cJ,A.bp],B.ap("t<vS>"))
D.aBm=new B.P("35 cm","35")
D.az9=new B.P("50 cm","50")
D.aAX=new B.P("70 cm","70")
D.ajd=w([D.aBm,D.az9,D.aAX],x.L)
D.ayr=new B.P("\xb15%","5")
D.aBn=new B.P("\xb18%","8")
D.azb=new B.P("\xb110%","10")
D.ajy=w([D.ayr,D.aBn,D.azb],x.L)
D.akA=w(["1.000","2.000","3.000","4.000"],x.s)
D.azk=new B.P("PSI","PSI")
D.azR=new B.P("bar","bar")
D.amI=w([D.azk,D.azR],x.L)
D.amS=w(["800","1.200","1.500","2.000"],x.s)
D.wE=new C.wi("Vaz\xe3o",0,"vazao")
D.wF=new C.wi("Calibra\xe7\xe3o",1,"calibracao")
D.Ur=new C.wi("Tanque",2,"tanque")
D.anI=w([D.wE,D.wF,D.Ur],B.ap("t<wi>"))
D.a_9=new B.p(1,0.8509803921568627,0.4196078431372549,0.12156862745098039,A.k)
D.a9Q=new C.mt("01","Laranja",D.a_9,0.4,!1)
D.a0l=new B.p(1,0.12156862745098039,0.47843137254901963,0.24313725490196078,A.k)
D.a9K=new C.mt("015","Verde",D.a0l,0.6,!1)
D.a_2=new B.p(1,0.8980392156862745,0.7215686274509804,0.09411764705882353,A.k)
D.a9L=new C.mt("02","Amarela",D.a_2,0.8,!0)
D.a0p=new B.p(1,0.49411764705882355,0.2901960784313726,0.6196078431372549,A.k)
D.a9N=new C.mt("025","Lil\xe1s",D.a0p,1,!1)
D.a9M=new C.mt("03","Azul",A.yT,1.2,!1)
D.a_Z=new B.p(1,0.7607843137254902,0.17647058823529413,0.17647058823529413,A.k)
D.a9J=new C.mt("04","Vermelha",D.a_Z,1.6,!1)
D.a_L=new B.p(1,0.47843137254901963,0.2901960784313726,0.1568627450980392,A.k)
D.a9O=new C.mt("05","Marrom",D.a_L,2,!1)
D.a24=new B.p(1,0.4196078431372549,0.4470588235294118,0.5019607843137255,A.k)
D.a9R=new C.mt("06","Cinza",D.a24,2.4,!1)
D.a1O=new B.p(1,0.9568627450980393,0.9568627450980393,0.9607843137254902,A.k)
D.a9P=new C.mt("08","Branca",D.a1O,3.2,!0)
D.aot=w([D.a9Q,D.a9K,D.a9L,D.a9N,D.a9M,D.a9J,D.a9O,D.a9R,D.a9P],B.ap("t<mt>"))
D.O7=new B.ac(A.Ae,A.nU,null)
D.RN=new C.Nw(0,"inRange")
D.axU=new C.Nw(1,"belowMin")
D.axV=new C.Nw(2,"aboveMax")
D.aA3=new B.P(A.m,"Dentro de \xb15% \xb7 pode aplicar")
D.T5=new B.X(18,18)
D.aM3=new B.by("crop-mode-selector",B.ap("by<b>"))
D.aPB=new C.wu("\xc1rea por carga","\u2014","Informe a capacidade da ca\xe7amba e a dose.",A.cd,null)
D.wS=new C.aje(0,"vazao")
D.aQA=new C.aje(1,"cobertura")
D.UO=new C.pW("\xc1rea por tanque","\u2014","Informe a capacidade do tanque e a taxa.",A.cd,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"cgI","bG8",()=>B.ft(new C.bup(),x.U))
w($,"ciE","bTM",()=>B.ft(new C.byD(),x.P))})()};
(a=>{a["k681rEeOzXJoy5InE7B9VLsOZnU="]=a.current})($__dart_deferred_initializers__);