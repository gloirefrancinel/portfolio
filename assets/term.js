/* Terminal : le CV sous forme d'arborescence */
(()=>{const out=$("#out"),input=$("#cmd"),P_=$("#ps1");
const liste=s=>s.split(",");
const F=(...rows)=>({rows});                       /* fichier */
const G=(titre,c,items)=>({titre,c,items:typeof items==="string"?liste(items):items});
const l=(k,v,c="net")=>({k,v,c});
const contact=["email","telephone","ville","LinkedIn","GitHub","site_web","CV"].filter(k=>CONFIG[k]).map(k=>l(k,CONFIG[k])).concat(CONFIG.autres_contacts.filter(a=>a.nom&&(a.valeur||a.lien)).map(a=>l(a.nom,a.valeur||a.lien)));
const nomf=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").split("-").slice(0,4).join("-")+".txt";
const dossier=(liste,cle,fn)=>{const o={};liste.forEach(x=>{let n=nomf(x[cle]);if(o[n])n=n.replace(".txt","-"+Object.keys(o).length+".txt");o[n]=fn(x)});return o};
const rows=(...r)=>F(...r.filter(x=>x.items?x.items.length:x.v));
const sys=(S["Systèmes et automatisation"]||"").split(","),virt=["Docker","Kubernetes","Control plane","Worker nodes"],auto=["Ansible","Git"];
const ROOT={
profil:{
 "identite.txt":rows(l("Nom",NOM),l("Titre",CONFIG.titre,"sys"),l("Présentation",CONFIG.presentation,"dev")),
 "stage.txt":rows(l("Type","Stage de fin d’études"),l("Durée",CONFIG.duree_stage,"sys"),l("Disponibilité",DISPO?"dès maintenant":DATE_TXT,"sec"),G("Stages recherchés","dev",DOMAINES))},
competences:{
 hard:{
  "reseaux.txt":F(G("Réseaux IP","net",S["Réseaux IP"]||"")),
  "cybersecurite.txt":F(G("Cybersécurité","sec",S["Cybersécurité"]||"")),
  "systemes.txt":F(G("Systèmes","sys",sys.filter(x=>!virt.includes(x)&&!auto.includes(x)))),
  "virtualisation.txt":F(G("Virtualisation et conteneurs","sys",sys.filter(x=>virt.includes(x)))),
  "automatisation.txt":F(G("Automatisation","sys",sys.filter(x=>auto.includes(x)))),
  "programmation.txt":F(G("Programmation et scripting","dev",S["Programmation et scripting"]||""))},
 "soft.txt":F(...Object.entries(CONFIG.soft_skills).map(([k,v])=>G(k,"sec",v))),
 "langues.txt":F(...CONFIG.langues.map(x=>l(x.nom,x.niveau)))},
"certifications.txt":F(...CONFIG.certifications.filter(c=>c.nom).map(c=>l(c.nom,[c.organisme,c.date,c.en_cours?"en cours":"obtenue"].filter(Boolean).join(" · "),c.en_cours?"sys":"net"))),
projets:Object.fromEntries(P.map(p=>[p[6]+".txt",F(l("Titre","(Projet) "+p[0],"sec"),l("Dates",p[1],"dev"),l("Domaine",p[2].join(" · "),"sys"),l("Résumé",p[3]),G("Technologies","net",p[4]))])),
formation:dossier(CONFIG.formations,"ecole",f=>rows(l("Diplôme","(Formation) "+f.diplome,"sec"),l("École",f.ecole,"sys"),l("Dates",f.dates,"dev"))),
experiences:dossier(CONFIG.experiences,"titre",x=>rows(l("Poste","(Stage) "+x.titre,"sec"),l("Lieu",x.organisme,"sys"),l("Dates",x.dates,"dev"),G("Missions","net",x.missions))),
...(contact.length?{"contact.txt":F(...contact)}:{})};

let cwd=[];
const dir=n=>n&&!n.rows;
const chemin=p=>"/"+p.join("/");
function resoudre(a=""){let p=a.startsWith("/")||a.startsWith("~")?[]:[...cwd];
 for(const s of a.replace(/^~/,"").split("/")){if(!s||s===".")continue;if(s===".."){p.pop();continue}
  let n=p.reduce((o,k)=>o[k],ROOT);if(!dir(n))return null;
  const k=Object.keys(n).find(k=>k.toLowerCase()===s.toLowerCase()||k.toLowerCase()===s.toLowerCase()+".txt");if(!k)return null;p.push(k)}
 return {p,n:p.reduce((o,k)=>o[k],ROOT)}}
const paire=(k,v,c)=>{const d=el("div","paire t-"+c);d.append(el("b",null,k),el("span",null,v));return d};
const bloc=g=>{const b=el("div","bloc t-"+g.c),i=el("div","items");g.items.forEach(x=>i.append(el("span",null,x)));b.append(el("div","titre",g.titre),i);return b};
const dire=(t,c="net")=>{const d=el("div","t-"+c,t);d.style.color="var(--t)";return d};
const afficher=f=>f.rows.map(r=>r.items?bloc(r):paire(r.k,r.v,r.c));
const fichiers=(n,p)=>dir(n)?Object.entries(n).flatMap(([k,v])=>fichiers(v,[...p,k])):[{p,f:n}];
const contenu=({p,n})=>fichiers(n,p).flatMap(x=>[dire("── "+chemin(x.p),"sys"),...afficher(x.f)]);
const noms=n=>Object.keys(n).map(k=>dir(n[k])?k+"/":k);
const arbre=(n,pre="")=>Object.keys(n).flatMap((k,i,a)=>{const fin=i===a.length-1,v=n[k];return[pre+(fin?"└── ":"├── ")+k+(dir(v)?"/":""),...(dir(v)?arbre(v,pre+(fin?"    ":"│   ")):[])]});
const erreur=t=>[dire(t,"sec")];
const voir=a=>{const r=resoudre(a);return r?contenu(r):erreur(`cat : ${a} : aucun fichier ou dossier de ce nom`)};

const C={
help:()=>[["ls [chemin]","lister un dossier"],["cd <dossier>","se déplacer (cd .., cd /formation)"],["cat <chemin>","afficher un fichier, un dossier ou *"],["pwd","dossier courant"],["tree","toute l’arborescence"],["grep <mot>","chercher dans le CV"],["echo <texte>","afficher un texte"],["clear","effacer"],["whoami, skills, certifs, projets, stage, traceroute","raccourcis"]].map(([k,v])=>paire(k,v,"net")),
pwd:()=>[dire(chemin(cwd))],
ls:a=>{const r=resoudre(a.find(x=>!x.startsWith("-")));if(!r)return erreur("ls : chemin introuvable");if(!dir(r.n))return[dire(r.p.at(-1))];const b=el("div","items t-net");noms(r.n).forEach(x=>{const s=el("span",null,x);if(x.endsWith("/"))s.className="d";b.append(s)});return[b]},
cd:a=>{const r=resoudre(a[0]||"/");if(!r||!dir(r.n))return erreur(`cd : ${a[0]} : ce n’est pas un dossier`);cwd=r.p;return[]},
cat:a=>a.length?a.flatMap(x=>x==="*"?contenu(resoudre(".")):voir(x.replace(/\/\*$/,""))):erreur("cat : indiquez un fichier, ex. cat profil/stage.txt"),
tree:()=>[el("pre",null,[chemin(cwd),...arbre(resoudre(".").n)].join("\n"))],
grep:a=>{const q=a.join(" ").toLowerCase();if(!q)return erreur("grep : indiquez un mot");const r=fichiers(ROOT,[]).flatMap(x=>x.f.rows.flatMap(r=>r.items||[r.v]).filter(v=>v.toLowerCase().includes(q)).map(v=>paire(chemin(x.p),v,"sys")));return r.length?r:erreur("Aucun résultat.")},
echo:a=>[dire(a.join(" ").replace(/^(["'])(.*)\1$/,"$2").replace(/\$PWD/g,chemin(cwd)).replace(/\$USER/g,NOM||"visiteur"))],
whoami:()=>voir("/profil/identite.txt"),
stage:()=>voir("/profil/stage.txt"),
skills:()=>voir("/competences"),
certifs:()=>voir("/certifications.txt"),
projets:()=>voir("/projets"),
traceroute:()=>[...CONFIG.formations.map(f=>[f.dates,"(Formation) "+f.ecole]),...CONFIG.experiences.map(x=>[x.dates,"(Stage) "+x.titre])].map(([d,n])=>[(d.match(/\d{4}/)||[""])[0],n]).sort((a,b)=>a[0].localeCompare(b[0])).map(([d,n],i)=>paire(`${i+1}  ${d}`,n,i%2?"sec":"net"))};

const invite=()=>`visiteur@cv:${cwd.length?chemin(cwd):"~"}$`;
const hist=[];let h=0;
function run(v){const t=v.trim();if(!t)return;hist.push(t);h=hist.length;const [c,...a]=t.split(/\s+/);
 if(c==="clear"){out.textContent="";return}
 const p=el("div","prompt",invite()+" "+t);out.append(p,...(Object.hasOwn(C,c)?C[c](a):erreur(`${c} : commande inconnue. Tapez help.`)));P_.textContent=invite();out.scrollTop=p.offsetTop-10}
$("#tf").onsubmit=e=>{e.preventDefault();run(input.value);input.value=""};
input.onkeydown=e=>{
 if(e.key==="ArrowUp"||e.key==="ArrowDown"){e.preventDefault();h=Math.max(0,Math.min(hist.length,h+(e.key==="ArrowUp"?-1:1)));input.value=hist[h]||""}
 if(e.key==="Tab"&&!e.shiftKey){const m=input.value.match(/^(.*\s)(\S*)$/);if(!m)return;const i=m[2].lastIndexOf("/")+1,base=m[2].slice(0,i),r=resoudre(base||".");if(!r||!dir(r.n))return;
  const c=noms(r.n).filter(x=>x.startsWith(m[2].slice(i)));if(c.length===1){e.preventDefault();input.value=m[1]+base+c[0]}}};
["help","ls","tree","cd competences","cd ..","cat *","skills","projets","traceroute","clear"].forEach(k=>{const b=el("button","chip",k);b.type="button";b.onclick=()=>run(k);$("#cmds").append(b)});
P_.textContent=invite();run("help");out.scrollTop=0;
})();
