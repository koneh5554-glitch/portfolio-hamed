<?php
require_once 'includes/data.php';
$pageTitle = 'Parcours | Koné Hamed';
$activePage = 'about';
include 'includes/header.php';
?>

<main class="page-wrapper">
  <div class="container" style="max-width:1040px;">
    <!-- En-tête -->
    <div style="margin-bottom:2.5rem;">
      <div class="parcours-label" style="margin-bottom:0.5rem;">PARCOURS</div>
      <h1 style="font-size:clamp(2.2rem, 5vw, 3rem); font-weight:900; line-height:1.1; margin-bottom:0.65rem;">
        Formation &amp; compétences
      </h1>
      <p class="text-muted" style="font-size:0.96rem; max-width:660px;">
        Élève Technicien Supérieur à l'INP-HB (ESI), en Électronique, Informatique et Télécommunications, avec une solide pratique en électromécanique.
      </p>
    </div>

    <!-- OBJECTIF -->
    <section class="parcours-section">
      <div class="parcours-label">OBJECTIF</div>
      <div style="font-size:1.05rem; color:var(--text-main); max-width:680px; line-height:1.65;">
        Mettre mes compétences en électronique, informatique et télécommunications au service de projets concrets, et progresser en cybersécurité.
      </div>
    </section>

    <!-- FORMATION -->
    <section class="parcours-section">
      <div class="parcours-label">FORMATION</div>
      <div>
        <div class="parcours-edu-item">
          <div class="text-muted" style="font-size:0.84rem;">2024 – 2026</div>
          <div>
            <h2 style="font-size:1.1rem; font-weight:800; margin-bottom:0.2rem;">
              Technicien Supérieur en Électronique, Informatique et Télécommunications (EIT)
            </h2>
            <div style="font-size:0.86rem; font-weight:700; color:var(--text-soft); margin-bottom:0.35rem;">
              INP-HB Yamoussoukro — École Supérieure d'Industrie (ESI)
            </div>
            <p class="text-muted" style="font-size:0.88rem;">Systèmes embarqués, IoT et programmation logicielle.</p>
            <ul class="parcours-bullets">
              <li>Électronique analogique et numérique</li>
              <li>Microcontrôleurs et systèmes embarqués</li>
              <li>Algorithmique et programmation</li>
              <li>Réseaux et télécommunications</li>
            </ul>
          </div>
        </div>

        <div class="parcours-edu-item">
          <div class="text-muted" style="font-size:0.84rem;">2024</div>
          <div>
            <h2 style="font-size:1.1rem; font-weight:800; margin-bottom:0.2rem;">
              Baccalauréat Série C
            </h2>
            <div style="font-size:0.86rem; font-weight:700; color:var(--text-soft); margin-bottom:0.35rem;">
              Lycée Municipal Djibo Sounkalo
            </div>
            <p class="text-muted" style="font-size:0.88rem;">Mathématiques et Sciences Physiques.</p>
          </div>
        </div>

        <div class="parcours-edu-item">
          <div class="text-muted" style="font-size:0.84rem;">2 ans</div>
          <div>
            <h2 style="font-size:1.1rem; font-weight:800; margin-bottom:0.2rem;">
              Apprentissage en Électromécanique Automobile
            </h2>
            <div style="font-size:0.86rem; font-weight:700; color:var(--text-soft); margin-bottom:0.35rem;">
              Atelier Électromécanique
            </div>
            <p class="text-muted" style="font-size:0.88rem;">Bases solides en mécanique et électricité, un atout en électronique appliquée.</p>
            <ul class="parcours-bullets">
              <li>Diagnostic électrique et câblage</li>
              <li>Réfection de démarreurs et alternateurs</li>
              <li>Sécurité et rigueur en atelier</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- COMPÉTENCES -->
    <section class="parcours-section">
      <div class="parcours-label">COMPÉTENCES</div>
      <div>
        <div class="skill-row">
          <div style="font-weight:700;">Électronique</div>
          <div class="text-muted">Conception et test de circuits, microcontrôleurs (ESP32, Arduino), IoT, SSI PACIFIC.</div>
        </div>
        <div class="skill-row">
          <div style="font-weight:700;">Informatique</div>
          <div class="text-muted">Développement web (HTML, CSS, JS, PHP), Python/Django, bases de données MySQL/PostgreSQL, Linux.</div>
        </div>
        <div class="skill-row">
          <div style="font-weight:700;">Télécommunications</div>
          <div class="text-muted">Réseaux locaux, adressage IP, routage, liaisons sans fil (Wi-Fi, GSM/GPRS, MQTT).</div>
        </div>
        <div class="skill-row">
          <div style="font-weight:700;">Cybersécurité</div>
          <div class="text-muted">Bonnes pratiques, pare-feu UFW, SSH sécurisé, sauvegarde et contrôle des accès.</div>
        </div>
        <div class="skill-row">
          <div style="font-weight:700;">Mécanique</div>
          <div class="text-muted">Électromécanique automobile, lecture de plans, assemblage et entretien.</div>
        </div>
      </div>
    </section>

    <!-- ATOUTS -->
    <section class="parcours-section">
      <div class="parcours-label">ATOUTS</div>
      <div class="grid-3">
        <div class="atout-card">
          <h3 style="font-size:1rem; font-weight:800; margin-bottom:0.35rem;">Polyvalence</h3>
          <p class="text-muted" style="font-size:0.86rem;">Du matériel jusqu'au logiciel et au réseau.</p>
        </div>
        <div class="atout-card">
          <h3 style="font-size:1rem; font-weight:800; margin-bottom:0.35rem;">Rigueur</h3>
          <p class="text-muted" style="font-size:0.86rem;">Je teste et je documente mon travail.</p>
        </div>
        <div class="atout-card">
          <h3 style="font-size:1rem; font-weight:800; margin-bottom:0.35rem;">Curiosité</h3>
          <p class="text-muted" style="font-size:0.86rem;">Je me forme en continu aux nouvelles technologies.</p>
        </div>
      </div>
    </section>
  </div>
</main>

<?php include 'includes/footer.php'; ?>
