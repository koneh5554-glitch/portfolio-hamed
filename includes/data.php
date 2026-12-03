<?php
$profile = [
    'fullName' => 'Koné Hamed',
    'title' => 'Technicien Supérieur en Électronique, Informatique et Télécommunications',
    'school' => 'INP-HB Yamoussoukro • ESI (STIC / EIT)',
    'email' => 'hamed.kone24@inphb.ci',
    'phone' => '+225 07 07 87 07 07',
    'whatsapp' => '2250707870707',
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
        'categoryLabel' => 'Systèmes Embarqués',
        'status' => 'Finalisé',
        'title' => 'Robot Autonome de Livraison de Gaz',
        'subtitle' => 'Navigation autonome, détection d\'obstacles et asservissement moteur',
        'summary' => 'Conception et programmation d\'un robot mobile capable de transporter une charge et d\'éviter les obstacles grâce à des capteurs ultrasoniques et une régulation PWM.',
        'image' => 'assets/img/projects/robot-livraison.jpg',
        'technologies' => ['Arduino', 'C/C++', 'Capteurs Ultrasons', 'Pont en H L298N', 'PWM'],
        'metrics' => [
            ['value' => '98%', 'label' => 'Fiabilité évitement'],
            ['value' => '15 kg', 'label' => 'Charge utile'],
        ],
        'context' => 'Projet académique visant à automatiser le transport de bouteilles de gaz en milieu domestique ou industriel léger.',
        'problem' => 'Assurer un déplacement fluide et sécurisé sans collision dans un environnement encombré.',
        'solution' => 'Intégration d\'un microcontrôleur Arduino couplé à des capteurs HC-SR04 et un pilotage différentiel des moteurs.',
        'results' => [
            'Déplacement autonome et évitement d\'obstacles en temps réel',
            'Stabilité mécanique validée sous charge',
            'Interface de commande manuelle de secours intégrée'
        ]
    ],
    [
        'id' => 'iot-thingsboard',
        'category' => 'iot',
        'categoryLabel' => 'IoT & Télémétrie',
        'status' => 'Opérationnel',
        'title' => 'Balise GPS Connectée & Suivi de Flotte',
        'subtitle' => 'Géolocalisation temps réel via GSM/GPRS et tableau de bord ThingsBoard',
        'summary' => 'Système de télémétrie embarqué basé sur ESP32 et module SIM808 transmettant les coordonnées GPS vers une plateforme IoT.',
        'image' => 'assets/img/projects/iot-thingsboard.jpg',
        'technologies' => ['ESP32', 'SIM808', 'MQTT', 'ThingsBoard', 'GPS/GPRS'],
        'metrics' => [
            ['value' => '< 3s', 'label' => 'Latence envoi'],
            ['value' => '24/7', 'label' => 'Supervision'],
        ],
        'context' => 'Besoin de suivi en temps réel de véhicules ou d\'équipements mobiles à moindre coût.',
        'problem' => 'Maintenir une transmission fiable même en zone à faible couverture réseau.',
        'solution' => 'Mise en place d\'un buffer local sur ESP32 et publication MQTT vers ThingsBoard avec alertes de géorepérage.',
        'results' => [
            'Visualisation cartographique en direct des trajets',
            'Historique des positions et alertes automatisées',
            'Réduction de la consommation énergétique en mode veille'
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
    ]
];
