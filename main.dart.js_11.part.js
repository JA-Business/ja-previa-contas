((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
c6a(d){var x
A:{if("stock_movement"===d){x=C.cF
break A}if("fueling"===d){x=C.fJ
break A}if("maintenance_request"===d){x=C.eT
break A}if("work_order"===d){x=C.Ba
break A}if("occurrence"===d){x=D.a7i
break A}x=C.l2
break A}return x},
bOZ(d){var x
A:{if("high"===d){x="Alta"
break A}if("medium"===d){x="M\xe9dia"
break A}if("low"===d){x="Baixa"
break A}x="-"
break A}return x},
bOY(d){var x
A:{if("high"===d){x=C.a_
break A}if("medium"===d){x=D.a20
break A}x=C.f
break A}return x},
c4y(d){var x=new A.bd(Date.now(),0,!1),w=A.cr(A.bq(x),A.b1(x),A.bh(x),0,0,0,0),v=A.cr(A.bq(d),A.b1(d),A.bh(d),0,0,0,0)
if(v.k(0,w))return"Hoje"
if(v.k(0,w.hz(-864e8)))return"Ontem"
return A.tw(v)},
bE_(d){return C.c.aL(C.l.j(A.j4(d)),2,"0")+":"+C.c.aL(C.l.j(A.mJ(d)),2,"0")},
c_C(){return new B.vo(null)},
vo:function vo(d){this.a=d},
UV:function UV(d,e,f){var _=this
_.w=d
_.x=e
_.y=f
_.z=30
_.at=_.as=_.Q=null
_.d=$
_.c=_.a=null},
bkp:function bkp(d){this.a=d},
bko:function bko(){},
bk5:function bk5(){},
bkb:function bkb(d){this.a=d},
bkc:function bkc(d){this.a=d},
bkd:function bkd(){},
bkg:function bkg(){},
bkh:function bkh(d,e,f){this.a=d
this.b=e
this.c=f},
bki:function bki(d){this.a=d},
bkj:function bkj(d){this.a=d},
bka:function bka(d,e){this.a=d
this.b=e},
bkk:function bkk(d){this.a=d},
bk9:function bk9(d,e){this.a=d
this.b=e},
bkl:function bkl(d){this.a=d},
bk8:function bk8(d,e){this.a=d
this.b=e},
bkm:function bkm(d){this.a=d},
bk7:function bk7(d){this.a=d},
bkn:function bkn(d){this.a=d},
bk6:function bk6(d){this.a=d},
bke:function bke(d,e,f){this.a=d
this.b=e
this.c=f},
bkf:function bkf(d){this.a=d},
ajc:function ajc(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
beI:function beI(d,e){this.a=d
this.b=e},
agc:function agc(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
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
_.at=o
_.ax=p
_.ay=q
_.ch=r
_.a=s},
b4a:function b4a(d,e){this.a=d
this.b=e},
b4b:function b4b(d){this.a=d},
b4c:function b4c(d){this.a=d},
b4d:function b4d(d){this.a=d},
b4e:function b4e(d){this.a=d},
b4f:function b4f(d){this.a=d},
aoj:function aoj(d,e,f){this.c=d
this.d=e
this.a=f},
bqF:function bqF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
G3:function G3(d,e,f){this.c=d
this.d=e
this.a=f},
UD:function UD(d,e,f){this.d=d
this.e=e
this.a=f},
akH:function akH(d){var _=this
_.w=d
_.x=!1
_.y=null
_.d=$
_.c=_.a=null},
bjO:function bjO(d){this.a=d},
bjP:function bjP(d,e){this.a=d
this.b=e},
bjQ:function bjQ(d){this.a=d},
bjR:function bjR(d,e){this.a=d
this.b=e},
bjS:function bjS(d,e){this.a=d
this.b=e},
m_:function m_(d,e,f){this.c=d
this.d=e
this.a=f}},D,F,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[23]
F=c[13]
E=c[21]
B.vo.prototype={
Z(){var x=$.af()
return new B.UV(new A.ak(C.K,x),new A.ak(C.K,x),new A.ak(C.K,x))}}
B.UV.prototype={
aA(){var x=this
x.aP()
x.Ds(30,!1)
x.w.a1(new B.bkp(x))},
m(){var x=this,w=x.w,v=w.O$=$.af()
w.G$=0
w=x.x
w.O$=v
w.G$=0
w=x.y
w.O$=v
w.G$=0
x.ar()},
Ds(d,e){var x=this,w=new A.bd(Date.now(),0,!1),v=A.cr(A.bq(w),A.b1(w),A.bh(w),0,0,0,0),u=v.hz(0-A.eT(d-1,0,0,0,0).a)
x.z=d
x.x.sb_(A.tw(u))
x.y.sb_(A.tw(v))
if(e)x.v(new B.bk5())},
alN(d){return this.Ds(d,!0)},
aBf(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=C.c.H(n.w.a.a).toLowerCase(),l=A.Ia(n.x.a.a),k=A.Ia(n.y.a.a),j=k==null?null:A.cr(A.bq(k),A.b1(k),A.bh(k),23,59,59,0),i=A.a([],y.i)
for(x=e.length,w=l!=null,v=j!=null,u=m.length!==0,t=0;t<e.length;e.length===x||(0,A.m)(e),++t){s=e[t]
r=n.Q
q=!1
if(r==null||s.a===r){r=n.as
if(r==null||s.f===r){r=n.at
if(r==null||s.e===r){if(w){r=s.c
p=r.a
o=l.a
if(p>=o)r=p===o&&r.b<l.b
else r=!0
r=!r}else r=!0
if(r){if(v){r=s.c
p=r.a
o=j.a
if(p<=o)r=p===o&&r.b>j.b
else r=!0
r=!r}else r=!0
if(r)if(u)if(!C.c.t(s.r.toLowerCase(),m))if(!C.c.t(s.f.toLowerCase(),m))if(!C.c.t(s.e.toLowerCase(),m)){r=s.z
r=r==null?null:C.c.t(r.toLowerCase(),m)
r=r===!0}else r=!0
else r=!0
else r=!0
else r=!0
else r=q}else r=q}else r=q}else r=q}else r=q
if(r)i.push(s)}return i},
azs(){var x=this.c
x.toString
A.fw(x,D.auA,"Praga, quebra de m\xe1quina, incidente ou dano clim\xe1tico","Nova ocorr\xeancia")},
q(a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1="Tentar novamente",a2=A.C(a7,C.w,y.w).w,a3=d.gY(),a4=a3.L($.b9(),y.W),a5=a4==null,a6=a5?a0:a4.a
if(a6==null)a6=C.e3
x=a5?a0:a4.d
w=a3.L($.asb(),y.D)
v=a3.L($.BL(),y.k)
u=a3.L($.as9(),y.r)
if(v.ghh()!=null&&v.gdF()==null)t=C.uh
else if(v.gcR()!=null){a3=v.gqf()
a3.toString
t=a3 instanceof A.hX?new A.ew(E.B4,"Sem conex\xe3o","Conecte-se \xe0 internet para carregar os registros da equipe. Voc\xea ainda pode registrar ocorr\xeancias offline.",new A.ah(a1,new B.bkb(d),C.af,a0,!1,a0),a0,a0):new A.ew(C.dn,"N\xe3o deu para carregar","N\xe3o foi poss\xedvel buscar os registros agora.",new A.ah(a1,new B.bkc(d),C.af,a0,!1,a0),a0,a0)}else{s=v.gu()
r=s==null?a0:s.d
if(r==null)r=C.ale
a3=y.N
a5=A.aN(a3)
for(q=r.length,p=0;p<r.length;r.length===q||(0,A.m)(r),++p)a5.K(0,r[p].f)
o=A.aa(a5,a5.$ti.c)
C.b.jK(o)
a3=A.aN(a3)
for(a5=r.length,p=0;p<r.length;r.length===a5||(0,A.m)(r),++p)a3.K(0,r[p].e)
n=A.aa(a3,a3.$ti.c)
C.b.jK(n)
m=d.aBf(0,r)
l=A.E(y.e,y.o)
for(a3=m.length,p=0;p<m.length;m.length===a3||(0,A.m)(m),++p){k=m[p]
a5=k.c
J.cg(l.bM(A.cr(A.bq(a5),A.b1(a5),A.bh(a5),0,0,0,0),new B.bkd()),k)}a3=l.$ti.i("cd<1>")
j=A.aa(new A.cd(l,a3),a3.i("T.E"))
C.b.cG(j,new B.bkg())
a3=y.p
a5=A.a([],a3)
if(J.de(u)){q=w!=null
i=q&&x!=null
q=q&&x!=null?new B.bkh(d,w,x):a0
C.b.n(a5,A.a([new B.ajc(u,i,q,new B.bki(d),a0),C.L],a3))}a5.push(new B.agc(d.w,d.x,d.y,d.z,d.Q,d.as,d.at,o,n,d.galM(),new B.bkj(d),new B.bkk(d),new B.bkl(d),new B.bkm(d),new B.bkn(d),a0))
a5.push(C.aE)
if(m.length===0){a3=r.length===0
q=a3?"Nenhum registro ainda":"Nenhum registro neste filtro"
a5.push(new A.ew(C.l2,q,a3?"Abastecimentos, movimenta\xe7\xf5es de estoque, manuten\xe7\xf5es e ocorr\xeancias da equipe aparecem aqui.":"Ajuste o per\xedodo ou limpe os filtros para ver outros registros.",a0,a0,a0))}else for(q=j.length,i=y.d,p=0;p<j.length;j.length===q||(0,A.m)(j),++p){h=j[p]
g=B.c4y(h)
f=A.a([new A.aD("wght",700)],i)
g=A.a([new A.ac(D.a4o,A.f(g,a0,a0,a0,a0,new A.G(!0,C.f,a0,"JaSans",a0,a0,13,C.J,a0,0,a0,a0,1.45,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,C.A,f,a0),a0,a0),a0)],a3)
f=l.h(0,h)
f.toString
f=J.a2(f)
while(f.p()){e=f.gA()
g.push(new B.aoj(e,new B.bke(d,e,a6),a0))}g.push(C.N)
C.b.n(a5,g)}t=A.u(a5,C.u,a0,C.d,C.e)}a3=y.p
return new A.iv(a0,C.cd,a0,new A.bt(C.iz,A.u(A.a([A.bk(C.ch,A.a([A.f("Tudo o que a equipe registrou no campo",a0,a0,a0,a0,A.h(a2.a.a<760?15:14,C.q,C.f),a0,a0),A.bk(C.a4,A.a([new A.ah("Atualizar",new B.bkf(d),C.at,E.B3,!1,a0),new A.ah("Nova ocorr\xeancia",d.gazr(),C.ab,a0,!1,a0)],a3),C.ap,8,8)],a3),C.aK,8,12),C.R,t],a3),C.u,a0,C.d,C.e),a0),a0)}}
B.ajc.prototype={
q(d){var x,w,v,u,t=this,s=null,r=A.C(d,C.w,y.w).w.a.a<760,q=A.S(12),p=A.a5(C.I,-1,1),o=t.c,n=J.aw(o),m=n.gB(o),l=n.gB(o)===1?"ocorr\xeancia pendente na fila offline":"ocorr\xeancias pendentes na fila offline",k=y.p
l=A.a([A.f(""+m+" "+l,s,s,s,s,A.h(r?13:12,C.r,C.f),s,s)],k)
if(t.d&&t.e!=null)l.push(new A.ah("Sincronizar",t.e,C.at,s,!1,s))
m=A.a([A.bk(C.ch,l,C.aK,6,8)],k)
for(o=n.ga3(o),n=y.d;o.p();){l=o.gA()
x=l.y
if(x!=null){w=l.w
v=r?16:14
u=A.a([new A.aD("wght",400)],n)
w=A.f(w,1,C.H,s,s,new A.G(!0,C.j,s,"JaSans",s,s,v,C.q,s,0,s,s,1.45,s,s,s,s,s,s,s,s,s,s,C.A,u,s),s,s)
v=A.a([new A.aD("wght",400)],n)
C.b.n(m,A.a([C.N,A.B(A.a([new A.bF(1,C.a2,A.u(A.a([w,A.f(x,s,s,s,s,new A.G(!0,C.a_,s,"JaSans",s,s,12,C.q,s,0,s,s,1.45,s,s,s,s,s,s,s,s,s,s,C.A,v,s),s,s)],k),C.x,s,C.d,C.e),s),new A.ah("Descartar",new B.beI(t,l),C.at,s,!1,s)],k),C.p,s,C.d,C.e,s)],k))}}return A.M(s,A.u(m,C.u,s,C.d,C.e),C.i,s,s,new A.K(C.X,s,p,q,s,s,C.t),s,s,s,s,C.hH,s,s,s)}}
B.agc.prototype={
q(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.C(d,C.w,y.w).w.a.a<760,i=l.c,h=i.a.a.length!==0||l.r!=null||l.w!=null||l.x!=null||l.f!==30,g=j?12:16,f=A.S(14),e=A.a5(C.V,-1,1)
i=A.l1(k,C.U,!1,i,k,A.kK(k,new A.eD(4,A.S(10),C.cB),k,C.dU,k,k,k,k,!0,new A.eD(4,A.S(10),C.cB),k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,"Buscar por produto, m\xe1quina, pessoa ou observa\xe7\xe3o\u2026",k,k,k,k,k,!0,k,k,k,!0,!0,!1,k,C.nS,k,k,k,k,k,k,k,k,k,k,k,k),!0,k,k,k,k,k,1,k,!1,k,k,k,C.O,k)
x=y.p
w=A.a([],x)
for(v=l.f,u=0;u<3;++u){t=D.aeq[u]
s=A.f(""+t+" dias",k,k,k,k,k,k,k)
r=v===t
q=r?C.m:C.I
w.push(A.bHo(k,s,k,new B.b4a(l,t),r,C.ak,k,new A.bl(q,1,C.a7,-1)))}if(h)w.push(A.o8(!1,D.aKC,k,k,!0,k,l.ch,k,k))
w=A.bk(C.a4,w,C.aK,8,8)
v=j?1/0:185
v=A.aX(A.jy(!1,!1,l.d,!1,k,k,k,"De",k,new B.b4b(l),C.fm),k,v)
s=j?1/0:185
s=A.aX(A.jy(!1,!1,l.e,!1,k,k,k,"At\xe9",k,new B.b4c(l),C.fm),k,s)
r=j?1/0:190
q=y.y
p=A.a([D.az3],q)
C.b.n(p,D.lr)
o=l.r
if(o==null)o=""
r=A.a([v,s,A.aX(new A.ct("Tipo",p,o,new B.b4d(l),k,k),k,r)],x)
v=l.y
if(v.length!==0){s=j?1/0:190
p=A.a([D.RZ],q)
for(o=v.length,u=0;u<v.length;v.length===o||(0,A.m)(v),++u){n=v[u]
p.push(new A.ao(n,n))}v=l.w
if(v==null)v=""
r.push(A.aX(new A.ct("Pessoa",p,v,new B.b4e(l),k,k),k,s))}v=l.z
if(v.length>1){s=j?1/0:190
q=A.a([D.RZ],q)
for(p=v.length,u=0;u<v.length;v.length===p||(0,A.m)(v),++u){m=v[u]
q.push(new A.ao(m,m))}v=l.x
if(v==null)v=""
r.push(A.aX(new A.ct("Fazenda",q,v,new B.b4f(l),k,k),k,s))}return A.M(k,A.u(A.a([i,C.L,w,C.F,A.bk(C.a4,r,C.ap,8,12)],x),C.u,k,C.d,C.e),C.i,k,k,new A.K(C.n,k,e,f,k,k,C.t),k,k,k,k,new A.N(g,g,g,g),k,k,k)}}
B.aoj.prototype={
q(d){var x=A.C(d,C.w,y.w).w,w=A.a([],y.s),v=this.c,u=v.w
if(u!=null)w.push(A.cq(u))
u=v.x
if(u!=null)w.push(A.lh(u))
return new A.ac(C.zU,new A.au(this.d,new B.bqF(this,d,new A.d9(x.a.a<760),C.b.an(w," ")),A.fo(D.lr,v.a)+": "+v.r,null,0.99,null),null)}}
B.G3.prototype={
q(d){var x=null,w=this.d,v=w.aH(0.1),u=A.S(99)
return A.M(x,A.f(this.c,x,x,x,x,A.h(11,C.o,w),x,x),C.i,x,x,new A.K(v,x,x,u,x,x,C.t),x,x,x,x,F.Ai,x,x,x)}}
B.UD.prototype={
Z(){return new B.akH(new A.ak(C.K,$.af()))}}
B.akH.prototype={
m(){var x=this.w
x.O$=$.af()
x.G$=0
this.ar()},
Fa(d){return this.aBC(d)},
aBC(d){var x=0,w=A.y(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$Fa=A.z(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.x){x=1
break}s.v(new B.bjO(s))
u=4
q=s.a.d
p=C.c.H(s.w.a.a)
if(p.length===0)p=null
x=7
return A.n(d.aTd(q.b,p),$async$Fa)
case 7:if(s.c==null){x=1
break}s.gY().b0($.BL())
q=s.c
q.toString
A.cl(q,!1).bQ()
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.a4(n)
if(q instanceof A.aU){r=q
if(s.c!=null)s.v(new B.bjP(s,r))}else if(s.c!=null)s.v(new B.bjQ(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.w(v,w)
case 2:return A.v(t.at(-1),w)}})
return A.x($async$Fa,w)},
q(d){var x,w=this,v=null,u=A.C(d,C.w,y.w).w,t=w.a.d,s=w.gY().L($.asb(),y.D),r=t.a,q=r==="occurrence"&&t.y!=="resolved"&&C.bt.t(0,w.a.e)&&s!=null,p=y.p
r=A.a([A.f(t.r,v,v,v,v,A.h(u.a.a<760?18:16,C.o,C.j),v,v),C.F,new B.m_("Tipo",A.fo(D.lr,r),v)],p)
u=t.as
if(u!=null)r.push(new B.m_("Categoria",A.fo(C.HG,u),v))
u=t.Q
if(u!=null)r.push(new B.m_("Gravidade",B.bOZ(u),v))
u=t.w
if(u!=null){u=A.cq(u)
x=t.x
x=x!=null?A.lh(x):""
r.push(new B.m_("Quantidade",C.c.H(u+" "+x),v))}if(t.ax)r.push(D.aP2)
u=t.y
if(u!=null)r.push(new B.m_("Status",u==="resolved"?"Resolvida":"Aberta",v))
r.push(new B.m_("Fazenda",t.e,v))
r.push(new B.m_("Registrado por",t.f,v))
u=t.c
r.push(new B.m_("Data e hora",A.tw(u)+" \xe0s "+B.bE_(u),v))
u=t.z
if(u!=null&&u.length!==0)r.push(new B.m_("Observa\xe7\xe3o",u,v))
if(t.gabr()!=null)C.b.n(r,A.a([C.R,new A.ah("Abrir no m\xf3dulo",new B.bjR(d,t),C.af,D.a6T,!1,v)],p))
if(q){u=A.a([D.a3z],p)
p=w.y
if(p!=null)u.push(new A.d5(p,!0,v))
u.push(A.bb(v,C.e7,w.w,!1,v,v,v,"Nota de resolu\xe7\xe3o (opcional)",500,1,!1,v,v,v))
p=w.x
x=p?"Salvando\u2026":"Marcar como resolvida"
u.push(new A.ah(x,p?v:new B.bjS(w,s),C.ab,v,!0,v))
C.b.n(r,u)}return new A.c5(A.u(r,C.u,v,C.d,C.e),v,v)}}
B.m_.prototype={
q(d){var x=null,w=A.C(d,C.w,y.w).w.a.a<760,v=A.aX(A.f(this.c,x,x,x,x,A.h(w?13:12,C.r,C.f),x,x),x,120)
return new A.ac(D.a4m,A.B(A.a([v,A.I(A.f(this.d,x,x,x,x,A.h(w?16:14,C.q,C.j),x,x),1)],y.p),C.x,x,C.d,C.e,x),x)}}
var z=a.updateTypes(["~(q{setStateNeeded:o})","~()"])
B.bkp.prototype={
$0(){return this.a.v(new B.bko())},
$S:0}
B.bko.prototype={
$0(){},
$S:0}
B.bk5.prototype={
$0(){},
$S:0}
B.bkb.prototype={
$0(){return this.a.gY().b0($.BL())},
$S:0}
B.bkc.prototype={
$0(){return this.a.gY().b0($.BL())},
$S:0}
B.bkd.prototype={
$0(){return A.a([],y.i)},
$S:1116}
B.bkg.prototype={
$2(d,e){return e.aF(0,d)},
$S:1117}
B.bkh.prototype={
$0(){return this.a.gY().X($.as9().gb4(),y.q).jY(this.b,this.c)},
$S:0}
B.bki.prototype={
$1(d){return this.a.gY().X($.as9().gb4(),y.q).M(0,d)},
$S:2}
B.bkj.prototype={
$1(d){var x=this.a
return x.v(new B.bka(x,d))},
$S:31}
B.bka.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bkk.prototype={
$1(d){var x=this.a
return x.v(new B.bk9(x,d))},
$S:31}
B.bk9.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.bkl.prototype={
$1(d){var x=this.a
return x.v(new B.bk8(x,d))},
$S:31}
B.bk8.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.bkm.prototype={
$0(){var x=this.a
return x.v(new B.bk7(x))},
$S:0}
B.bk7.prototype={
$0(){return this.a.z=0},
$S:0}
B.bkn.prototype={
$0(){var x=this.a
return x.v(new B.bk6(x))},
$S:0}
B.bk6.prototype={
$0(){var x=this.a
x.w.dB(C.bv)
x.at=x.as=x.Q=null
x.Ds(30,!1)},
$S:0}
B.bke.prototype={
$0(){var x,w,v=this.b,u=this.a.c
u.toString
x=A.fo(D.lr,v.a)
w=v.c
A.fw(u,new B.UD(v,this.c,null),v.e+" \xb7 "+A.tw(w)+" \xe0s "+B.bE_(w),x)
return null},
$S:0}
B.bkf.prototype={
$0(){return this.a.gY().b0($.BL())},
$S:0}
B.beI.prototype={
$0(){return this.a.f.$1(this.b.a)},
$S:0}
B.b4a.prototype={
$1(d){return this.a.Q.$1(this.b)},
$S:13}
B.b4b.prototype={
$1(d){return this.a.ay.$0()},
$S:41}
B.b4c.prototype={
$1(d){return this.a.ay.$0()},
$S:41}
B.b4d.prototype={
$1(d){var x=d.length===0?null:d
return this.a.as.$1(x)},
$S:2}
B.b4e.prototype={
$1(d){var x=d.length===0?null:d
return this.a.at.$1(x)},
$S:2}
B.b4f.prototype={
$1(d){var x=d.length===0?null:d
return this.a.ax.$1(x)},
$S:2}
B.bqF.prototype={
$3(d,e,f){var x,w,v,u,t,s,r=this,q=null,p=A.C(r.b,C.P,y.w).w.ax?C.E:C.a8,o=e?C.X:C.n,n=A.S(12),m=A.a5(f?C.m:C.V,-1,1),l=r.a.c,k=l.a,j=B.c6a(k),i=k==="occurrence"
j=A.bE(j,i?B.bOY(l.Q):C.f,q,q,q,18)
x=l.ax
w=r.c
if(x){w=w.a
v=A.h(w?16:14,C.o,C.j).aJg(C.f,C.pS)
u=v
v=w
w=u}else{w=w.a
v=A.h(w?16:14,C.o,C.j)
u=v
v=w
w=u}t=y.p
w=A.a([A.f(l.r,q,q,q,q,w,q,q)],t)
s=r.d
if(s.length!==0)w.push(A.f(s,q,q,q,q,A.h(13,C.o,C.f),q,q))
if(x)w.push(new B.G3("Estornado",C.f,q))
if(i&&l.Q!=null){x=l.Q
w.push(new B.G3("Gravidade "+B.bOZ(x).toLowerCase(),B.bOY(x),q))}if(i){i=l.y==="resolved"
x=i?"Resolvida":"Aberta"
w.push(new B.G3(x,i?C.m:C.f,q))}i=A.bk(C.a4,w,C.aK,4,8)
k=C.b.an(A.a([A.fo(D.lr,k),l.f,l.e,B.bE_(l.c)],y.s)," \xb7 ")
k=A.a([i,C.ai,A.f(k,q,q,q,q,A.h(v?13:12,C.r,C.f),q,q)],t)
l=l.z
if(l!=null&&l.length!==0)C.b.n(k,A.a([C.ai,A.f(l,2,C.H,q,q,A.h(v?13:12,C.r,C.f),q,q)],t))
return A.c0(q,A.B(A.a([new A.ac(C.iN,j,q),C.aa,A.I(A.u(k,C.x,q,C.d,C.e),1),C.S,D.awl],t),C.x,q,C.d,C.e,q),C.i,q,C.M,new A.K(o,q,m,n,q,q,C.t),p,q,C.da,q)},
$C:"$3",
$R:3,
$S:5}
B.bjO.prototype={
$0(){var x=this.a
x.x=!0
x.y=null},
$S:0}
B.bjP.prototype={
$0(){var x=this.a
x.x=!1
x.y=this.b.b},
$S:0}
B.bjQ.prototype={
$0(){var x=this.a
x.x=!1
x.y="N\xe3o deu para marcar como resolvida agora."},
$S:0}
B.bjR.prototype={
$0(){var x,w=this.a
A.cl(w,!1).bQ()
x=this.b.gabr()
x.toString
A.ck(w).bI(x,null)},
$S:0}
B.bjS.prototype={
$0(){return this.a.Fa(this.b)},
$S:0};(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u
var v
x(v=B.UV.prototype,"galM",0,1,function(){return{setStateNeeded:!0}},["$2$setStateNeeded","$1"],["Ds","alN"],0,0,0)
w(v,"gazr","azs",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.lp,[B.vo,B.UD])
x(A.mj,[B.UV,B.akH])
x(A.nm,[B.bkp,B.bko,B.bk5,B.bkb,B.bkc,B.bkd,B.bkh,B.bka,B.bk9,B.bk8,B.bkm,B.bk7,B.bkn,B.bk6,B.bke,B.bkf,B.beI,B.bjO,B.bjP,B.bjQ,B.bjR,B.bjS])
w(B.bkg,A.nn)
x(A.jS,[B.bki,B.bkj,B.bkk,B.bkl,B.b4a,B.b4b,B.b4c,B.b4d,B.b4e,B.b4f,B.bqF])
x(A.F,[B.ajc,B.agc,B.aoj,B.G3,B.m_])})()
A.Bk(b.typeUniverse,JSON.parse('{"UD":{"Z":[],"e":[]},"vo":{"Z":[],"e":[]},"UV":{"a7":["vo"]},"ajc":{"F":[],"e":[]},"agc":{"F":[],"e":[]},"aoj":{"F":[],"e":[]},"G3":{"F":[],"e":[]},"akH":{"a7":["UD"]},"m_":{"F":[],"e":[]}}'))
var y=(function rtii(){var x=A.ap
return{k:x("bI<vZ?>"),e:x("bd"),d:x("t<aD>"),y:x("t<+id,label(b,b)>"),s:x("t<b>"),i:x("t<vY>"),p:x("t<e>"),r:x("r<kR>"),o:x("r<vY>"),w:x("hW"),q:x("rb"),N:x("b"),D:x("bC6?"),W:x("hv?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.a20=new A.p(1,0.7098039215686275,0.43137254901960786,0.03529411764705882,C.k)
D.a3z=new A.il(28,1,C.I,null)
D.a4m=new A.N(0,5,0,5)
D.a4o=new A.N(0,6,0,8)
D.a6T=new A.aj(58460,"MaterialIcons",null,!0)
D.a7i=new A.aj(62224,"MaterialIcons",null,!1)
D.aeq=x([7,30,90],A.ap("t<q>"))
D.aAK=new A.ao("stock_movement","Estoque")
D.aAl=new A.ao("fueling","Abastecimento")
D.aBq=new A.ao("maintenance_request","Manuten\xe7\xe3o")
D.ayp=new A.ao("work_order","Ordem de servi\xe7o")
D.ayU=new A.ao("occurrence","Ocorr\xeancia")
D.lr=x([D.aAK,D.aAl,D.aBq,D.ayp,D.ayU],y.y)
D.auA=new A.z1(null,null,null,null)
D.awl=new A.ac(C.iN,C.hT,null)
D.az3=new A.ao("","Todos")
D.RZ=new A.ao("","Todas")
D.aKC=new A.i7("Limpar filtros",null,null,null,null,null,null,null,null,null)
D.aP2=new B.m_("Situa\xe7\xe3o","Estornado",null)})()};
(a=>{a["3cOBbQl1ZGNQ9A+WEc43bIgmS24="]=a.current})($__dart_deferred_initializers__);