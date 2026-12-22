<?php
$profile = [
    'fullName' => 'Koné Hamed',
    'title' => 'Technicien Supérieur en Électronique, Informatique et Télécommunications',
    'school' => 'INP-HB Yamoussoukro • ESI (STIC / EIT)',
    'email' => 'hamed.kone24@inphb.ci',
    'phone' => '+225 01 41 46 77 05 / 07 16 76 74 88',
    'whatsapp' => '2250141467705',
    'location' => 'Yamoussoukro / Abidjan, Côte d\'Ivoire',
    'github' => 'https://github.com/koneh5554-glitch',
    'linkedin' => 'https://www.linkedin.com',
    'cvPdf' => 'docs/CV_KONE_HAMED_EIT.pdf',
    'cvDocx' => 'docs/CV_KONE_HAMED_EIT.docx',
];

$projects = [
    [
        'id' => 'omnipos',
        'category' => 'web',
        'categoryLabel' => 'Développement Web',
        'status' => 'Opérationnel',
        'title' => 'OmniPOS — Gestion de Supermarché',
        'subtitle' => 'Logiciel tout-en-un : caisse ultra-rapide, gestion des stocks et comptabilité',
        'summary' => 'Application web complète conçue pour simplifier les opérations quotidiennes d\'un supermarché : point de vente (caisse), suivi des stocks en temps réel et comptabilité.',
        'image' => 'assets/img/projects/omnipos.jpg',
        'demoUrl' => '../supermarché/index.php',
        'technologies' => ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
        'metrics' => [
            ['value' => 'POS', 'label' => 'Caisse rapide'],
            ['value' => '100%', 'label' => 'Gestion Stocks & Compta'],
        ],
        'context' => 'Développement d\'une solution de gestion commerciale adaptée aux supermarchés et points de vente.',
        'problem' => 'Accélérer le passage en caisse tout en gardant un contrôle précis sur l\'état des stocks et la comptabilité.',
        'solution' => 'Interface web ergonomique en PHP/MySQL avec modules dédiés pour la vente, l\'inventaire et le suivi financier.',
        'results' => [
            'Passage en caisse fluide et rapide',
            'Suivi automatisé des niveaux de stock',
            'Tableau de bord comptable centralisé'
        ]
    ],
    [
        'id' => 'robot-livraison',
        'category' => 'embedded',
        'categoryLabel' => 'Systèmes Embarqués & IoT',
        'status' => 'Projet Professionnel',
        'title' => 'Robot Autonome de Livraison de Bouteilles de Gaz',
        'subtitle' => 'Quartier Lycée de Tiébissou — ESP32, Moteur BLDC, GNSS RTK & supervision Django/MQTT',
        'summary' => 'Conception et réalisation d\'un robot mobile autonome à quatre roues (type voiturette) capable de transporter 24 bouteilles de gaz B6 (144 kg) le long d\'un parcours défini, avec détection d\'obstacles et supervision à distance.',
        'image' => 'assets/img/projects/robot-livraison.jpg?v=2',
        'imageFit' => 'contain',
        'technologies' => ['ESP32', 'Moteur BLDC', 'HC-SR04', 'SinoGNSS K827', 'LiFePO4', 'MQTT / WebSocket', 'Django', 'PostgreSQL', 'Leaflet'],
        'metrics' => [
            ['value' => '24 B6 (144 kg)', 'label' => 'Charge utile'],
            ['value' => '4 heures', 'label' => 'Autonomie batterie'],
        ],
        'context' => 'Dans le quartier Lycée de Tiébissou, la livraison de bouteilles de gaz B6 à la main, à vélo ou à moto dans des ruelles étroites impose un effort physique important et des risques de chute. Projet mené à l\'INP-HB (ESI) en équipe (Kone Hamed, Cisse Yaya, Momo Yeri Grâce Divine).',
        'problem' => 'Concevoir un véhicule autonome compact à quatre roues capable de transporter jusqu\'à 300 kg de masse totale en toute sécurité, de détecter et contourner les obstacles, et d\'offrir 4 heures d\'autonomie.',
        'solution' => 'Architecture combinant une caisse en tubes carrés d\'acier (140×100×75 cm), un moteur brushless BLDC alimenté par batterie LiFePO4, une commande par ESP32 avec capteurs ultrasoniques HC-SR04, localisation SinoGNSS K827, ESP32-CAM et supervision temps réel via MQTT, WebSocket, Django, PostgreSQL et OpenStreetMap/Leaflet.',
        'results' => [
            'Dimensionnement mécanique complet pour 24 bouteilles B6 (144 kg de charge utile, 300 kg masse totale)',
            'Schéma structurel de câblage et brochage complet de l\'ESP32 validés',
            'Architecture de supervision temps réel (MQTT + Django + PostgreSQL + Leaflet) définie'
        ]
    ],
    [
        'id' => 'iot-thingsboard',
        'category' => 'iot',
        'categoryLabel' => 'IoT & Télémétrie',
        'status' => 'Prototype Validé',
        'title' => 'Balise GPS Connectée pour les Véhicules de l\'INP-HB',
        'subtitle' => 'Géolocalisation temps réel (ESP32 + SIM808), sauvegarde carte SD et supervision ThingsBoard',
        'summary' => 'Conception et réalisation d\'un système embarqué de géolocalisation basé sur ESP32 et SIM808 transmettant en temps réel la position et la vitesse des véhicules vers ThingsBoard, avec sauvegarde locale sur carte SD en zone blanche.',
        'image' => 'assets/img/projects/iot-thingsboard.jpg?v=3',
        'gallery' => [
            'assets/img/projects/iot-thingsboard.jpg?v=3',
            'assets/img/projects/iot-prototype.jpg'
        ],
        'technologies' => ['ESP32', 'SIM808 (GPS/GPRS)', 'Carte Micro SD', 'LM2596', 'ThingsBoard', 'HTTP / JSON', 'C++ (Arduino IDE)'],
        'metrics' => [
            ['value' => '15 s', 'label' => 'Intervalle télémétrie'],
            ['value' => '32 Go', 'label' => 'Boîte noire SD'],
        ],
        'context' => 'Projet découverte et d\'application mené à l\'INP-HB (ESI, 2025-2026) pour doter la flotte de véhicules de l\'institut d\'un suivi en temps réel, prévenir les vols et optimiser la logistique.',
        'problem' => 'Assurer un suivi fiable et continu des véhicules même en cas de coupure GSM/GPRS (zones blanches) tout en maîtrisant le coût du prototype.',
        'solution' => 'Microcontrôleur ESP32 couplé au module SIM808 (GPS + GSM/GPRS), régulateur LM2596, lecteur carte Micro SD (fichier backup.txt synchronisé automatiquement au retour réseau) et tableau de bord ThingsBoard (carte OpenStreetMap, jauge de vitesse, historique).',
        'results' => [
            'Prototype assemblé, simulé sous Proteus et testé avec succès en conditions réelles',
            'Transmission HTTP/JSON toutes les 15 secondes vers ThingsBoard Cloud',
            'Sauvegarde locale sur carte SD et resynchronisation automatique en cas de perte réseau'
        ]
    ],
    [
        'id' => 'web-dashboard',
        'category' => 'web',
        'categoryLabel' => 'Développement Web',
        'status' => 'Déployé',
        'title' => 'Plateforme Web de Gestion & Suivi Académique',
        'subtitle' => 'Application web dynamique avec authentification et tableaux de bord',
        'summary' => 'Développement d\'une application web complète permettant la gestion des utilisateurs, le suivi des activités et l\'export de rapports.',
        'image' => 'assets/img/projects/web-dashboard.jpg',
        'technologies' => ['HTML5', 'CSS3', 'JavaScript', 'PHP / Django', 'MySQL'],
        'metrics' => [
            ['value' => '100%', 'label' => 'Responsive'],
            ['value' => 'MySQL', 'label' => 'Base relationnelle'],
        ],
        'context' => 'Digitalisation des processus de suivi administratif et pédagogique.',
        'problem' => 'Centraliser les données dispersées dans des fichiers tableurs.',
        'solution' => 'Architecture MVC sécurisée avec gestion des rôles, requêtes préparées et interface ergonomique.',
        'results' => [
            'Interface claire accessible sur ordinateur et mobile',
            'Sécurisation des accès et validation des formulaires',
            'Gain de temps notable dans la génération des bilans'
        ]
    ],
    [
        'id' => 'fire-safety',
        'category' => 'electronics',
        'categoryLabel' => 'Électronique & SSI',
        'status' => 'Stage Terrain',
        'title' => 'Maintenance & Câblage SSI (Système PACIFIC)',
        'subtitle' => 'Détection incendie, centrales adressables et mise en sécurité',
        'summary' => 'Intervention sur des systèmes de sécurité incendie industriels : diagnostic de boucles, remplacement de détecteurs et tests d\'alarme.',
        'image' => 'assets/img/projects/fire-safety.jpg',
        'technologies' => ['SSI PACIFIC', 'Détection Incendie', 'Câblage', 'Multimètre'],
        'metrics' => [
            ['value' => 'SSI', 'label' => 'Norme sécurité'],
            ['value' => '0', 'label' => 'Défaut résiduel'],
        ],
        'context' => 'Stage d\'application en entreprise spécialisée dans la sécurité incendie.',
        'problem' => 'Identifier rapidement les défauts de ligne ou de communication sur les centrales.',
        'solution' => 'Contrôle méthodique des boucles de détection, mesure d\'isolement et essais fonctionnels.',
        'results' => [
            'Remise en conformité des zones surveillées',
            'Maîtrise des procédures de test et de consignation'
        ]
    ],
    [
        'id' => 'linux-server',
        'category' => 'networks',
        'categoryLabel' => 'Réseaux & Systèmes',
        'status' => 'Opérationnel',
        'title' => 'Administration Serveur Linux & Services Réseau',
        'subtitle' => 'Déploiement Apache/Nginx, SSH sécurisé, DNS et pare-feu',
        'summary' => 'Configuration et sécurisation d\'un environnement serveur Linux pour l\'hébergement d\'applications web et la supervision réseau.',
        'image' => 'assets/img/projects/linux-server.jpg',
        'technologies' => ['Linux', 'Apache', 'SSH', 'UFW', 'Bash'],
        'metrics' => [
            ['value' => '99.9%', 'label' => 'Disponibilité'],
            ['value' => 'SSH', 'label' => 'Accès chiffré'],
        ],
        'context' => 'Mise en place d\'une infrastructure fiable pour héberger des services internes.',
        'problem' => 'Garantir la disponibilité et la sécurité face aux accès non autorisés.',
        'solution' => 'Durcissement SSH, règles de pare-feu strictes et automatisation des sauvegardes par scripts Bash.',
        'results' => [
            'Serveur stable et sécurisé prêt pour la production',
            'Déploiement rapide des applications PHP et Python'
        ]
    ],
];

$experiences = [
    [
        'id' => 'stage-aeg',
        'badge' => 'Stage Sécurité Incendie',
        'role' => 'Technicien Stagiaire en Systèmes de Sécurité Incendie (SSI)',
        'company' => 'AEG / Sécurité Incendie',
        'location' => 'Côte d\'Ivoire',
        'period' => '2025',
        'description' => 'Immersion technique sur les installations de détection et de mise en sécurité incendie (système PACIFIC), diagnostic et maintenance préventive.',
        'tasks' => [
            'Installation et câblage de détecteurs automatiques et déclencheurs manuels',
            'Vérification des centrales SSI et levée de défauts de boucle',
            'Tests fonctionnels des asservissements et sirènes d\'évacuation',
            'Rédaction des fiches d\'intervention et de contrôle'
        ],
        'technologies' => ['SSI PACIFIC', 'Câblage courant faible', 'Multimètre', 'Maintenance préventive']
    ],
    [
        'id' => 'stage-mandigo',
        'badge' => 'Stage Développement Web',
        'role' => 'Développeur Web Stagiaire',
        'company' => 'Mandigo (Écosystème Digital)',
        'location' => 'Côte d\'Ivoire',
        'period' => '2025 - 2026',
        'description' => 'Participation à la conception et à l\'intégration d\'interfaces web modernes, responsives et connectées à des bases de données.',
        'tasks' => [
            'Intégration HTML5 / CSS3 / JavaScript responsive',
            'Développement de fonctionnalités back-end et gestion de formulaires',
            'Tests d\'ergonomie, débogage et optimisation des performances',
            'Travail collaboratif avec Git et GitHub'
        ],
        'technologies' => ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'Git / GitHub']
    ],
    [
        'id' => 'atelier-electro',
        'badge' => 'Apprentissage Terrain',
        'role' => 'Apprenti en Électromécanique Automobile',
        'company' => 'Atelier Électromécanique',
        'location' => 'Côte d\'Ivoire',
        'period' => '2 ans',
        'description' => 'Formation pratique de deux années en diagnostic électrique, câblage, réparation de démarreurs/alternateurs et rigueur d\'atelier.',
        'tasks' => [
            'Diagnostic de pannes électriques sur véhicules',
            'Réfection de faisceaux et remplacement de composants',
            'Lecture de schémas électriques et utilisation d\'appareils de mesure'
        ],
        'technologies' => ['Électromécanique', 'Diagnostic électrique', 'Câblage', 'Outillage']
    ],
    [
        'id' => 'formation-service-civique',
        'badge' => 'Formation Civique',
        'role' => 'Service Civique National (OSCN)',
        'company' => 'Office du Service Civique National',
        'location' => 'Côte d\'Ivoire',
        'period' => '2024 - 2025',
        'description' => 'Formation citoyenne, leadership, discipline, travail en équipe et engagement communautaire.',
        'tasks' => [
            'Participation aux activités citoyennes et d\'intérêt général',
            'Développement du sens des responsabilités et de la discipline',
            'Esprit d\'équipe et gestion de projets collectifs'
        ],
        'technologies' => ['Leadership', 'Citoyenneté', 'Travail en équipe']
    ],
    [
        'id' => 'formation-anglais',
        'badge' => 'Formation Linguistique',
        'role' => 'Formation en Anglais',
        'company' => 'Formation Certifiante',
        'location' => 'Côte d\'Ivoire',
        'period' => '2024',
        'description' => 'Renforcement des compétences en anglais général et technique pour la communication professionnelle et la documentation.',
        'tasks' => [
            'Compréhension et rédaction de documentation technique en anglais',
            'Communication orale et expression professionnelle'
        ],
        'technologies' => ['Anglais technique', 'Communication']
    ]
];
