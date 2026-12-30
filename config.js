/* ============================================================
   FICHIER DE PARAMÈTRES : réglages généraux.
   Projets : config-projets.js · Stages : config-stages.js
   Formations : config-formations.js
   Modifiez le texte entre guillemets, enregistrez, rechargez la page.
   Champ vide ("") ou liste vide ([]) = l'information disparaît.
   Liens : commencer par https://
   ============================================================ */
const CONFIG = {
  // Identité (affichée en haut de la première page)
  prenom: "Gloire - Francinel",
  nom: " KOUETOUPA - MANOTI",
  titre: "Réseaux et sécurité informatique",
  accroches: ["Élève ingénieur à Télécom SudParis", "Institut Polytechnique de Paris", "En recherche d’un stage de fin d’études"],
  presentation: "En 3e année (Bac+5), je cherche un stage de fin d’études de 6 mois.",

  // Stage recherché
  date_disponibilite: "2027-03-01",   // AAAA-MM-JJ
  duree_stage: "6 mois",
  stages_recherches: ["Réseaux IP", "Réseaux et Sécurité", "DevOps / DevSecOps", "SOC", "IAM Engineering", "Audit Réseau"],
  
  // Contact
  email: "",
  telephone: "",
  ville: "",
  LinkedIn: "https://www.linkedin.com/in/gloirefrancinelkm",
  GitHub: "",
  site_web: "",
  CV: "cv.pdf",            // lien, ou fichier du dossier, ex. "cv.pdf"
  autres_contacts: [],   // ex. [{"nom": "TryHackMe", "valeur": "mon-pseudo", "lien": "https://..."}]

  // Certifications : déposez l'image dans assets/certifs/ sous le nom indiqué.
  // Image absente = la carte s'adapte. lien vide = pas de bouton.
  certifications: [
    {"nom": "CCNP ENCOR", "organisme": "Cisco", "date": "", "en_cours": false, "image": "assets/certifs/ccnp-encor.png", "liens": [
        {"texte": "Voir le badge", "url": "https://www.credly.com/badges/324bcf51-7811-4be7-92a3-de271587a978"},
        {"texte": "Voir les labs", "url": "https://github.com/GloryFrancy/CCNP/tree/main/Enterprise%20Core"}
    ]},
    
    {"nom": "CCNA 3 | Enterprise Networking, Security, and Automation", "organisme": "Cisco", "date": "", "en_cours": false, "image": "assets/certifs/ccna3.png", "lien": "https://www.credly.com/badges/8b9ee0a8-ea1c-4401-8aeb-09c3764b95dd"},
    {"nom": "CCNA 2 | Switching, Routing, and Wireless Essentials", "organisme": "Cisco", "date": "", "en_cours": false, "image": "assets/certifs/ccna2.png", "lien": "https://www.credly.com/badges/81645b93-7ff3-4a89-853a-cf61c9a3706a"},
    {"nom": "CCNA 1 | Introduction to Networks", "organisme": "Cisco", "date": "", "en_cours": false, "image": "assets/certifs/ccna1.png", "lien": "https://www.credly.com/badges/4008f6b0-106f-45dd-9271-297a0251b889"},
    
    {"nom": "FortiGate 7.4 Administrator Self-Paced", "organisme": "Fortinet", "date": "", "en_cours": false, "image": "assets/certifs/nse4.png", "lien": ""},
    
    {"nom": "CyberOps Associate", "organisme": "Cisco", "date": "", "en_cours": false, "image": "assets/certifs/cyberops.png", "lien": "https://www.credly.com/badges/c062dd2f-0af4-4d0a-a76a-c8cda83ae4d2"},
    
    {"nom": "MOOC Sécurité des Réseaux Informatiques", "organisme": "Institut Mines Télécoms", "date": "", "en_cours": false, "image": "assets/certifs/mooc-sri.png", "liens": [
        {"texte": "Voir le badge", "url": "https://openbadgefactory.com/obv3/credentials/d2a4ed9e4407aa5b36a7377db71d8b5914261b4f"},
        {"texte": "Voir les labs & notes", "url": "https://github.com/GloryFrancy/ComputerNetworkSecurity-MOOC"}
    ]},

    {"nom": "CCNP ENARSI", "organisme": "Cisco", "date": "", "en_cours": true, "image": "assets/certifs/enarsi.png", "lien": ""},
    
    
    {"nom": "Certified Kubernetes Administrator", "organisme": "CNCF / Linux Foundation", "date": "", "en_cours": true, "image": "assets/certifs/cka.png", "lien": ""}
  ],


  competences: {"Réseaux IP":"BGP,OSPF,EIGRP,RIP,Inter-VLAN,MPLS,VLAN,LACP,PAgP,STP,ACL,DHCP,DNS,VRRP,HSRP,GRE,VPN,SPAN,Cisco EEM,NetFlow,VTI,IP SLA,NTP,SNMP,Syslog,VRF,NAT,CoPP,Notions SDN",
  "Cybersécurité":"Cryptographie,TLS,IPsec,PKI/X.509,FortiGate,Iptables,Ebtables,SSH,Notions SOC et CSIRT,Cyber Threat Intelligence,Architecture de sécurité réseaux",
  "Systèmes et automatisation":"Linux,RBAC,Docker,Kubernetes,Control plane,Worker nodes,Git,Ansible",
  "Programmation et scripting":"C,Java,Python,SQL,NoSQL,Kotlin,VHDL,Sockets,Bash,Symfony,PHP,HTML,CSS"},

  soft_skills: {
    "Collaboration": ["Travail en équipe", "Adaptabilité"],
    "Méthode": ["Rigueur", "Esprit d’analyse", "Autonomie"],
    "Engagement": ["Persévérance", "Maîtrise de soi"]
  },
  langues: [
    {"nom": "Français", "niveau": "Bilingue", "jauge": 6},   // jauge : de 1 à 6
    {"nom": "Anglais", "niveau": "B2", "jauge": 4}
  ]
};
