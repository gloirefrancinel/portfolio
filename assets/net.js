/* Architecture réseau interactive : plus court chemin (Dijkstra, comme OSPF) */
(()=>{const svg=$("#topo");
const mk=(t,a,p=svg,txt)=>{const e=document.createElementNS("http://www.w3.org/2000/svg",t);for(const k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;p.append(e);return e};

/* x, y, largeur, hauteur, couleur, titre */
[[10,10,290,140,"#9b72e8","Site distant · VPN IPsec"],
[315,10,1175,140,"#2f9fe0","Internet et opérateurs · eBGP, MPLS"],
[470,165,560,125,"#2f9fe0","Bordure · BGP, NAT, CoPP, IP SLA"],
[470,305,560,250,"#e8822a","Périmètre · FortiGate HA, IPS en coupure"],
[10,165,445,390,"#e8822a","DMZ · services exposés"],
[1045,165,445,390,"#e0608a","SOC, PKI et administration"],
[470,570,560,125,"#9b72e8","Cœur · OSPF aire 0, LACP"],
[10,710,710,355,"#2f9fe0","Campus · VLAN, STP, HSRP, 802.1X"],
[735,710,755,355,"#2bb58a","Datacenter · Kubernetes"]].forEach(([x,y,w,h,c,t])=>{
 mk("rect",{x,y,width:w,height:h,rx:12,class:"zone",stroke:c});mk("text",{x:x+12,y:y+20,class:"ztitle",fill:c},svg,t)});

/* id : [x, y, image, nom, détail, certifications, explication]
   A=CCNA P=CCNP F=NSE4 O=CyberOps S=Sécurité des réseaux K=CKA */
const N={
SITE:[80,75,"bat","Agence","10.20.0.0/16","AP","Site distant relié au siège par un tunnel chiffré."],
VPN:[215,75,"vpn","VPN","IPsec IKEv2","PFS","Passerelle de l’agence : tunnel IPsec vers le FortiGate."],
ISP1:[610,75,"rt","ISP1","AS 65001","AP","Opérateur principal."],
ISP2:[890,75,"rt","ISP2","AS 65002","AP","Second opérateur, pour le double raccordement."],
Vous:[1150,75,"bat","Vous","Votre entreprise","","Et si le prochain nœud de mon parcours était votre équipe ?"],
R1:[610,222,"rt","R1","eBGP principal","AP","Routeur de bordure : BGP, NAT, protection du plan de contrôle."],
R2:[890,222,"rt","R2","eBGP secours","AP","Second routeur de bordure, relié à R1 en iBGP."],
FW1:[610,365,"fw","FW1","FortiGate actif","FS","Filtrage par zones, inspection TLS et terminaison VPN."],
FW2:[890,365,"fw","FW2","FortiGate passif","FS","Reprend le trafic si FW1 tombe (cluster HA FGCP)."],
IPS1:[610,483,"ids","IPS1","inline","SOF","Bloque les attaques reconnues avant le cœur."],
IPS2:[890,483,"ids","IPS2","inline","SOF","Second capteur, sur le chemin de secours."],
DSW:[340,420,"sw","SW-DMZ","VLAN 50","AFS","Commutateur de la zone exposée, isolée du réseau interne."],
RP:[210,270,"lb","Reverse proxy","NGINX, TLS","SK","Point d’entrée unique des services web publiés."],
WEB:[75,345,"srv","Webmail","Bulwark","S","Interface web de messagerie."],
MAIL:[210,455,"srv","SMTP","Stalwart","S","Serveur de messagerie auto-hébergé."],
DNS:[75,490,"srv","DNS public","zone externe","AS","Résolution des noms exposés."],
MSW:[1120,365,"sw","SW-MGMT","VLAN 99","APS","Réseau d’administration séparé : SSH, SNMPv3, Syslog, NTP."],
SIEM:[1260,250,"siem","SIEM","journaux","O","Centralise et corrèle les événements de sécurité."],
CTI:[1410,250,"pc","CTI","AIL Framework","O","Veille sur les menaces, alimente la détection."],
PKI:[1260,370,"srv","PKI","X.509, OCSP","SK","Autorité de certification : TLS, mTLS, VPN et 802.1X."],
ANA:[1410,370,"pc","Poste SOC","alertes","O","Qualification des alertes et réponse aux incidents."],
NDR:[1260,490,"ids","IDS","copie SPAN","OSP","Sonde passive qui analyse le trafic recopié."],
AAA:[1410,490,"srv","AAA","RADIUS, LDAP","APSK","Authentification des utilisateurs et des administrateurs."],
C1:[610,627,"sw","C1","cœur L3","AP","Cœur de réseau principal."],
C2:[890,627,"sw","C2","cœur L3","AP","Cœur de réseau redondant."],
D1:[230,770,"sw","D1","HSRP actif","AP","Distribution : routage inter-VLAN et ACL."],
D2:[500,770,"sw","D2","HSRP veille","AP","Passerelle de secours des VLAN."],
SW1:[120,885,"sw","SW1","VLAN 10","A","Accès : 802.1X, DHCP snooping, port security."],
SW2:[365,885,"sw","SW2","VLAN 20","A","Accès des services administratifs."],
SW3:[610,885,"sw","SW3","VLAN 30","A","Accès Wi-Fi et invités."],
AP1:[80,1000,"ap","AP1","WPA3-Entreprise","AS","Wi-Fi des collaborateurs."],
Moi:[230,1000,"pc","Moi","10.10.10.42","","Mon poste de travail."],
PC:[365,1000,"pc","Postes","bureautique","A","Postes utilisateurs."],
AP2:[610,1000,"ap","AP2","invités","AS","Wi-Fi invités, isolé du réseau interne."],
T1:[890,770,"sw","DC1","inter-VLAN","AP","Commutateur du datacenter."],
T2:[1180,770,"sw","DC2","redondance","AP","Second commutateur du datacenter."],
LB:[800,885,"lb","Load Balancer","VIP cluster","K","Répartit les requêtes entre les workers."],
CP:[940,885,"k8s","Control plane","API, etcd","K","Pilote le cluster, avec RBAC et SSO OIDC."],
W1:[1070,885,"srv","Worker 1","pods","K","Exécute les applications."],
W2:[1180,885,"srv","Worker 2","pods","K","Second nœud d’exécution."],
W3:[1290,885,"srv","Worker 3","pods","K","Troisième nœud, pour la résilience."],
SAN:[1420,885,"racks","Stockage","volumes","K","Volumes persistants du cluster."],
GRAF:[940,1000,"grafana","Grafana","métriques","K","Tableaux de bord du cluster."],
DB:[1180,1000,"db","Bases","MongoDB, Redis","K","Données des applications."],
CD:[1340,1000,"srv","GitOps","Argo CD, Ansible","K","Déploiement automatisé et reproductible."]};

/* a-b-coût */
const L=("SITE-VPN-1,VPN-ISP1-20,ISP1-Vous-10,ISP2-Vous-12,ISP1-ISP2-5,R1-ISP1-10,R2-ISP2-10,R1-R2-3,FW1-R1-5,FW2-R2-5,FW1-R2-9,FW2-R1-9,FW1-FW2-1,"+
"IPS1-FW1-2,IPS2-FW2-2,C1-IPS1-2,C2-IPS2-2,C1-C2-2,D1-C1-4,D1-C2-6,D2-C1-6,D2-C2-4,D1-D2-2,SW1-D1-4,SW1-D2-8,SW2-D1-4,SW2-D2-8,SW3-D1-8,SW3-D2-4,"+
"AP1-SW1-2,Moi-SW1-1,Moi-SW2-6,PC-SW2-1,AP2-SW3-1,DSW-FW1-30,DSW-FW2-30,RP-DSW-1,WEB-DSW-1,MAIL-DSW-1,DNS-DSW-1,"+
"MSW-C2-30,MSW-FW1-30,SIEM-MSW-1,CTI-MSW-1,PKI-MSW-1,ANA-MSW-1,NDR-MSW-1,AAA-MSW-1,"+
"T1-C1-4,T1-C2-6,T2-C1-6,T2-C2-4,T1-T2-2,LB-T1-1,CP-T1-1,W1-T1-1,W2-T2-1,W3-T2-1,SAN-T2-1,GRAF-T1-1,DB-T2-1,CD-T2-1").split(",").map(s=>{const [a,b,c]=s.split("-");return{a,b,c:+c,up:true}});
const VIA={"DSW-FW2":[[500,315],[750,315]],"MSW-FW1":[[1000,425],[750,425]]};
const pts=l=>[N[l.a].slice(0,2),...(VIA[l.a+"-"+l.b]||[]),N[l.b].slice(0,2)];
const str=p=>p.map(q=>q.join(",")).join(" ");

mk("polyline",{class:"tunnel",points:"215,75 450,75 450,350 610,365"});
for(const l of L){const points=str(pts(l));l.el=mk("polyline",{points,class:"link"});
 mk("polyline",{points,class:"hit"}).onclick=()=>{l.up=!l.up;route()}}

const nodes={},TRANSIT=["sw","rt","fw","ids","vpn"];let cible="Vous",path=[];
for(const k in N){const [x,y,img,nom,det,,desc]=N[k],g=mk("g",{class:"node",tabindex:0,role:"button","aria-label":nom+" : "+desc});
 mk("image",{href:`assets/3d/${img}.webp`,x:x-43,y:y-36,width:86,height:66},g);
 mk("text",{x,y:y+43},g,nom);mk("text",{x,y:y+56,class:"det"},g,det);nodes[k]=g;
 g.onclick=()=>choisir(k);g.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();choisir(k)}}}
for(const l of L){const a=N[l.a],b=N[l.b];l.txt=mk("text",{x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,class:"cost"},svg,l.c)}

function choisir(k){cible=k==="Moi"?"Vous":k;const i=$("#info");i.textContent="";i.append(el("b",null,N[k][3]+" · "),N[k][6]);route()}
function route(){const d={Moi:0},prev={},todo=new Set(Object.keys(N));
 while(todo.size){let u=null;for(const k of todo)if(k in d&&(u===null||d[k]<d[u]))u=k;if(u===null)break;todo.delete(u);
  if(u!=="Moi"&&!TRANSIT.includes(N[u][2]))continue;
  for(const l of L){if(!l.up)continue;const v=l.a===u?l.b:l.b===u?l.a:null;if(v&&todo.has(v)&&!(d[v]<=d[u]+l.c)){d[v]=d[u]+l.c;prev[v]=u}}}
 path=[];if(cible in d)for(let k=cible;k;k=prev[k])path.unshift(k);
 for(const l of L){const on=path.some((n,i)=>(n===l.a&&path[i+1]===l.b)||(n===l.b&&path[i+1]===l.a));l.el.setAttribute("class","link"+(!l.up?" down":on?" path":""));l.txt.classList.toggle("on",on)}
 for(const k in nodes){nodes[k].classList.toggle("path",path.includes(k));nodes[k].classList.toggle("cible",k===cible)}
 const s=$("#status");s.textContent="";
 if(path.length)s.append(el("b",null,path.map(k=>N[k][3]).join(" → ")),` · coût ${d[cible]}`);
 else s.append(el("b",null,N[cible][3]+" injoignable."),` Rétablissez le réseau.`)}

/* Filtre par certification */
const btns=[["","Tout"],["A","CCNA"],["P","CCNP ENCOR"],["F","NSE 4"],["O","CyberOps"],["S","Sécurité des réseaux"],["K","CKA (en cours)"]].map(([c,t])=>{
 const b=el("button","btn",t);b.setAttribute("aria-pressed",!c);$("#certs").append(b);
 b.onclick=()=>{btns.forEach(x=>x.setAttribute("aria-pressed",x===b));for(const k in nodes)nodes[k].classList.toggle("off",!!c&&!N[k][5].includes(c))};return b});

$("#cut").onclick=()=>{const c=L.filter(l=>l.el.classList.contains("path"));if(c.length){c[Math.floor(Math.random()*c.length)].up=false;route()}};
$("#heal").onclick=()=>{L.forEach(l=>l.up=true);cible="Vous";route()};
route();
if(!still){const pk=[0,1,2,3,4].map(()=>mk("circle",{r:6,class:"pkt"}));
 (function move(t){const way=[];path.slice(1).forEach((n,i)=>{const l=L.find(l=>(l.a===path[i]&&l.b===n)||(l.b===path[i]&&l.a===n)),p=pts(l);if(l.b===path[i])p.reverse();p.slice(1).forEach((q,j)=>way.push([p[j],q]))});
  pk.forEach((p,i)=>{if(!way.length){p.style.display="none";return}p.style.display="";const u=((t/6000+i/5)%1)*way.length,s=Math.floor(u),f=u-s,[a,b]=way[s];p.setAttribute("cx",a[0]+(b[0]-a[0])*f);p.setAttribute("cy",a[1]+(b[1]-a[1])*f)});requestAnimationFrame(move)})(0)}
})();
