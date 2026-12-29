/* ============================================================
   PROJETS : tout se passe dans ce fichier.
   Pour ajouter : copiez le modèle ci-dessous (sans les signes de
   commentaire), collez-le dans la liste, remplissez, enregistrez.
   L’ordre de la liste = l’ordre d’affichage.
   N’oubliez pas la virgule entre deux blocs.
   Un lien dont l’url est vide ("") n’est pas affiché.

  {
    id: "mon-projet",            // unique, sans espaces ni accents
    titre: "Mon projet",
    dates: "janv. – févr. 2027",
    domaines: ["Cloud"],         // créent les boutons de filtre
    resume: "Phrase courte.",
    description: "Texte de la page du projet.",
    technologies: ["Docker"],
    sections: [ { titre: "Étapes", etapes: [ ["Titre", "Explication"] ] } ],
    note: "",
    liens: [ {texte: "Voir le code sur Git", url: "https://..."} ]
  },
   ============================================================ */
CONFIG.projets = [
  {
    id: "pki",
    titre: "Infrastructure à clés publiques (PKI)",
    dates: "déc. 2025 – janv. 2026",
    domaines: ["Sécurité"],
    resume: "Conception d’une chaîne de confiance complète, gestion du cycle de vie des certificats X.509 et sécurisation des échanges en mTLS.",
    description: "Deux réalisations complémentaires autour des infrastructures à clés publiques : gérer le cycle de vie des certificats d’une entreprise, de l’émission à la révocation, puis sécuriser un service avec mTLS et un chiffrement hybride.",
    technologies: ["PKI", "X.509", "mTLS", "OpenSSL", "Nginx", "Apache", "OCSP", "Wireshark", "Python"],
    sections: [
      { titre: "Réalisation 1 · PKI d’entreprise (lab du MOOC Sécurité des réseaux)", etapes: [
        ["Mettre en place le laboratoire", "Lab Labtainers à quatre machines : serveur web, autorité de certification et deux postes utilisateurs."],
        ["Créer l’autorité racine", "Clé RSA 2048 bits protégée en AES-256 et certificat X.509 auto-signé valable 5 ans."],
        ["Émettre le certificat du serveur", "Clé privée, demande de signature (CSR) avec l’extension subjectAltName, puis signature par l’autorité."],
        ["Activer HTTPS sur Apache", "Déploiement du certificat et de la clé sur le serveur web, puis import du certificat racine dans Firefox pour établir la confiance."],
        ["Authentifier les utilisateurs par certificat", "Certificats clients exportés au format PKCS#12. Apache impose leur présentation et filtre l’accès selon l’organisation."],
        ["Révoquer avec une CRL", "Révocation d’un certificat compromis, génération de la liste de révocation et vérification par Apache."],
        ["Vérifier en temps réel avec OCSP", "Certificat dédié au répondeur OCSP, puis vérification en ligne du statut des certificats."],
        ["Activer l’OCSP stapling", "Le serveur joint lui-même la réponse OCSP à la négociation TLS. Tests avec le répondeur arrêté pour observer l’effet du cache."],
      ]},
      { titre: "Réalisation 2 · PKI, TLS mutuel et chiffrement hybride (déc. 2025 – janv. 2026)", recommencer_a_1: true, etapes: [
        ["Préparer l’environnement", "Deux machines virtuelles Linux (serveur et client) avec adresses IP statiques et connectivité vérifiée."],
        ["Créer l’autorité de certification", "Certificat racine auto-signé avec OpenSSL, puis un certificat serveur pour Nginx et un certificat client signés par cette autorité."],
        ["Comparer HTTP et HTTPS", "Nginx en reverse proxy, d’abord en HTTP puis en HTTPS (TLS 1.2). Captures Wireshark pour comparer le trafic en clair et chiffré, et identifier l’échange de clés."],
        ["Imposer le TLS mutuel", "Nginx exige un certificat client émis par l’autorité. Une connexion sans certificat valide est refusée, et la réaction de TLS est analysée dans Wireshark."],
        ["Implémenter RSA en Python", "Génération de clés 2048 bits, puis chiffrement et déchiffrement avec les opérations mathématiques de base, sans padding, dans un but pédagogique."],
        ["Créer un serveur de déchiffrement", "Serveur Flask derrière le reverse proxy : le client envoie un message chiffré en POST, le serveur le déchiffre. Échanges analysés avec Wireshark."],
        ["Passer au chiffrement hybride", "Message JSON : contenu chiffré en AES-256-CBC, clé AES protégée par RSA, signature et horodatage contre le rejeu. Protection contre l’attaque de l’homme du milieu."],
      ]},
    ],
    note: "",
    liens: [
      {texte: "R1_Lab (Git)", url: "https://github.com/GloryFrancy/ComputerNetworkSecurity-MOOC/tree/main/S3"},
      {texte: "R2_Rapport (PDF)", url: "assets/crypto_rapport2.pdf"},
      {texte: "R2_Lab (PDF)", url: "assets/crypto_sujet2.pdf"}
    ]
  },
  {
    id: "kubernetes",
    titre: "Plateforme cloud native sous Kubernetes",
    dates: "mars – avril 2026",
    domaines: ["Cloud", "Sécurité"],
    resume: "Infrastructure résiliente et automatisée : SSO, contrôle d’accès par rôles, reverse proxy, répartition de charge et supervision.",
    description: "Construction progressive d’un service web à haute disponibilité : d’une application Flask dans un conteneur jusqu’à une architecture Kubernetes exposée en HTTPS, répliquée et supervisée.",
    technologies: ["Kubernetes", "Ansible", "Helm", "ArgoCD", "OIDC/LDAP", "RBAC", "Grafana", "Docker", "Flask", "MongoDB", "Redis", "NGINX"],
    sections: [
      { titre: "Conteneurisation", etapes: [
        ["Préparer le poste", "Installation de Docker, de uv et d’un environnement Python virtuel."],
        ["Conteneuriser une application Flask", "Page affichant nom, projet, version, nom d’hôte et date. Image Alpine publiée sur Docker Hub."],
        ["Déployer MongoDB", "Base de données lancée avec Docker Compose et premiers enregistrements ajoutés à la main."],
        ["Relier l’application à la base", "Chaque requête enregistre l’IP du client et la date ; la page affiche les 10 derniers enregistrements. Réseau Docker dédié, version V2."],
        ["Ajouter un équilibreur de charge", "NGINX répartit le trafic entre une instance Flask avec base et une sans base."],
      ]},
      { titre: "Passage à Kubernetes", etapes: [
        ["Accéder au cluster", "Installation de kubectl et configuration de l’accès via Rancher et le fichier kubeconfig."],
        ["Lancer un premier Pod", "Déploiement en ligne de commande dans un namespace personnel, testé par port-forwarding."],
        ["Déclarer un Deployment et un Service", "Fichier YAML avec service ClusterIP et ressources : 0,1 CPU et 100 Mo demandés, 0,2 CPU et 200 Mo au maximum."],
        ["Déployer l’application et sa base", "Trois réplicas de l’application web, MongoDB, services ClusterIP et résolution par KubeDNS."],
        ["Surveiller l’état des conteneurs", "Sondes de vivacité (liveness probes) adaptées aux serveurs web et à la base."],
        ["Exposer les services", "Ingress avec MetalLB, puis certificat TLS émis par cert-manager et Let’s Encrypt."],
      ]},
      { titre: "Industrialisation et données", etapes: [
        ["Automatiser avec Helm", "Chart déployant toute l’infrastructure, avec l’hôte et le port de la base dans des ConfigMaps."],
        ["Rendre la base persistante", "MongoDB en StatefulSet, volume persistant Longhorn et service headless."],
        ["Mettre à jour sans interruption", "Nouvelle version des images déployée en rolling update."],
        ["Mettre à l’échelle automatiquement", "Ajout de Pods au-delà de 60 % de CPU, jusqu’à 10 Pods."],
        ["Cloisonner le réseau", "NetworkPolicy réservant l’accès à la base aux Pods web."],
        ["Répliquer MongoDB", "Replica set configuré manuellement, avec un primaire et des secondaires."],
        ["Empaqueter la base répliquée", "Chart Helm déployant l’architecture primaire et secondaires."],
      ]},
      { titre: "API et cache", etapes: [
        ["Créer une API REST", "Conteneur Flask dédié exposant les derniers enregistrements via l’Ingress."],
        ["Découpler le front", "La page interroge l’API en JavaScript au lieu de passer par le rendu Flask."],
        ["Compter les visites avec Redis", "Compteur partagé entre les réplicas, mis à jour par l’API."],
      ]},
    ],
    note: "",
    
    liens: [
      {texte: "Voir le code sur Git", url: "https://github.com/GloryFrancy/Kubernetes"},
      {texte: "Voir l'énoncé", url: "https://github.com/ComplexNetTSP/NET4255"},
      //{texte: "Lire le rapport (PDF)", url: "assets/rapport-mon-projet.pdf"}
    ]
  },
  {
    id: "smtp",
    titre: "Serveur SMTP auto-hébergé",
    dates: "juillet – août 2026",
    domaines: ["Réseau", "Cloud"],
    resume: "Déploiement d’un serveur de messagerie avec Stalwart et le webmail Bulwark, derrière nginx, avec Docker.",
    description: "Déploiement d’un serveur de messagerie auto-hébergé avec Stalwart et le webmail Bulwark, derrière nginx, avec Docker.",
    technologies: ["Stalwart", "Bulwark", "nginx", "Docker"],
    sections: [],
    note: "",
    liens: [
      {texte: "Documentation de Stalwart", url: "https://stalw.art/docs/install/"},
      {texte: "Documentation de Bulwark", url: "https://docs.bulwarkmail.org/"},
      {texte: "Voir le code sur Git", url: ""},
    ]
  },
  {
    id: "docker-android",
    titre: "Docker natif sur Android",
    dates: "février 2026",
    domaines: ["Système"],
    resume: "Root et flash d’un appareil, puis compilation et déploiement d’un kernel personnalisé pour exécuter Docker.",
    description: "Faire tourner Docker directement sur un Samsung Galaxy A34 5G (SM-A346B, Android 14) en compilant et en flashant un noyau qui active les fonctions nécessaires aux conteneurs. Projet d’équipe NET 4251, Cloud et Sécurité.",
    technologies: ["Linux kernel", "Android", "Docker"],
    sections: [
      { titre: "Préparation", etapes: [
        ["Déverrouiller et rooter le téléphone", "Mises à jour refusées, déverrouillage OEM et débogage USB activés, puis root avec Magisk (procédure réalisée sous Ubuntu et sous Windows avec Odin)."],
        ["Installer les outils", "Outils de compilation, ADB, fastboot et Heimdall."],
        ["Récupérer les sources du noyau", "Archive SM-A346B téléchargée sur le portail Samsung Open Source puis extraite."],
        ["Installer les chaînes de compilation", "Clang et LLVM, compilateurs croisés ARM64 et ARM32."],
      ]},
      { titre: "Configuration et compilation du noyau", etapes: [
        ["Identifier les besoins de Docker", "Namespaces pour l’isolation, cgroups pour les limites de ressources, OverlayFS pour les couches d’images, veth, bridge et netfilter pour le réseau."],
        ["Fusionner la configuration", "Un fragment d’options Docker est ajouté à la configuration Samsung."],
        ["Vérifier la configuration", "Contrôle avec le script check-config.sh de Moby, vérification des options SELinux et sauvegarde de la configuration."],
        ["Compiler", "Compilation LLVM de 15 à 45 minutes. Le fichier utile est Image.gz."],
      ]},
      { titre: "Flash du noyau", etapes: [
        ["Sauvegarder l’image boot", "Copie de la partition boot d’origine, indispensable en cas de bootloop."],
        ["Reconstruire l’image boot", "Avec Android Image Kitchen : décompression, remplacement du noyau, recompression."],
        ["Flasher et redémarrer", "Écriture de la nouvelle image sur la partition boot. Restauration possible avec Heimdall en mode Download."],
      ]},
      { titre: "Docker dans Termux", etapes: [
        ["Installer l’environnement", "Termux, outils de base et dépôt root."],
        ["Configurer le démon Docker", "Fichier daemon.json adapté à Android et script de démarrage automatique de dockerd."],
        ["Valider", "Exécution du conteneur de test."],
      ]},
    ],
    note: "Limites constatées : le Wi-Fi peut ne plus fonctionner avec le noyau compilé. La configuration retenue utilise le pilote de stockage vfs, sans bridge ni règles iptables.",
    liens: [
      {texte: "Voir le code sur Git", url: "https://github.com/GloryFrancy/Samsung/blob/main/SamSungA34.md"},
      {texte: "Voir le resultat", url: "assets/samsung.png"},
    ]
  },
  {
    id: "uplift",
    titre: "Uplift modeling",
    dates: "avril – juin 2026",
    domaines: ["Data"],
    resume: "Évaluation de l’effet causal d’un traitement avec des modèles S-Learner et T-Learner, validation croisée et courbes AUUC.",
    description: "Évaluation de l’effet causal d’un traitement avec des modèles S-Learner et T-Learner (Random Forest et réseaux de neurones), validation croisée et courbes AUUC.",
    technologies: ["Python", "Random Forest", "Réseaux de neurones", "AUUC"],
    sections: [],
    note: "",
    liens: [
      {texte: "Voir le code sur Git", url: ""},
    ]
  },
  {
    id: "ecommerce",
    titre: "Site de e-commerce",
    dates: "sept. – déc. 2025",
    domaines: ["Développement"],
    resume: "Développement d’un site marchand avec Symfony, à partir d’une modélisation UML.",
    description: "Développement d’un site marchand avec Symfony, PHP, HTML, CSS et Bootstrap, à partir d’une modélisation UML.",
    technologies: ["Symfony", "PHP", "HTML/CSS", "Bootstrap", "UML"],
    sections: [],
    note: "",
    liens: [
      {texte: "Voir le code sur Git", url: ""},
    ]
  }
];
