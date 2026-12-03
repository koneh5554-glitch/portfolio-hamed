<?php
require_once 'includes/data.php';
$pageTitle = 'Koné Hamed | Technicien Supérieur EIT';
$activePage = 'home';
include 'includes/header.php';

$featuredProjects = array_slice($projects, 0, 3);
$featuredExperiences = array_slice($experiences, 0, 2);
$techStack = ['HTML5', 'CSS3', 'JavaScript', 'Python', 'Django', 'PHP', 'Arduino', 'ESP32', 'Linux', 'ThingsBoard', 'Git', 'GitHub'];
?>

<main>
  <!-- HERO -->
  <section class="hero">
    <div class="container hero-grid">
      <div>
        <div style="font-size:1.75rem; font-weight:800; margin-bottom:0.4rem;">
          Hello<span class="text-gold">.</span>
        </div>
        <div class="hero-sub" style="display:flex; align-items:center; gap:0.75rem; margin-bottom:1rem;">
          <span style="width:40px; height:2px; background:var(--gold-400); display:inline-block;"></span>
          <span class="text-soft" style="font-weight:600;">Je suis Hamed</span>
        </div>

        <h1 class="hero-title">Technicien Supérieur</h1>
        <div class="hero-subtitle">EIT & Développeur Informatique</div>

        <p class="text-muted" style="max-width:540px; margin-bottom:2rem;">
          Élève Technicien Supérieur à l'INP-HB (ESI). Je conçois et développe des solutions concrètes associant systèmes embarqués, IoT et programmation logicielle.
        </p>

        <div class="hero-actions" style="display:flex; flex-wrap:wrap; gap:1rem; margin-bottom:2rem;">
          <a href="contact.php" class="btn btn-gold">Me contacter</a>
          <a href="<?php echo $profile['cvPdf']; ?>" download class="btn btn-outline">Mon CV (PDF)</a>
        </div>

        <div class="hero-socials" style="display:flex; align-items:center; gap:0.75rem; font-size:0.8rem;">
          <span class="text-muted" style="text-transform:uppercase; font-weight:700;">Réseaux :</span>
          <a href="<?php echo $profile['github']; ?>" target="_blank" class="pill">GitHub</a>
          <a href="<?php echo $profile['linkedin']; ?>" target="_blank" class="pill">LinkedIn</a>
        </div>
      </div>

      <div>
        <div class="portrait-frame">
          <img src="assets/img/avatar.png" alt="Koné Hamed">
        </div>
      </div>
    </div>
  </section>

  <!-- TECH STACK -->
  <section class="tech-strip">
    <div class="container tech-strip-inner">
      <?php foreach ($techStack as $tech): ?>
        <span><?php echo htmlspecialchars($tech); ?></span>
      <?php endforeach; ?>
    </div>
  </section>

  <!-- ABOUT -->
  <section class="section">
    <div class="container grid-2" style="align-items:center;">
      <div style="display:flex; flex-direction:column; gap:1.25rem; border-left:2px solid var(--gold-400); padding-left:1.5rem;">
        <div class="card">
          <h3 style="font-size:1.05rem; margin-bottom:0.25rem;">Systèmes Embarqués & Robotique</h3>
          <p class="text-muted" style="font-size:0.85rem;">Arduino, ESP32, capteurs, actionneurs, régulation moteur</p>
        </div>
        <div class="card">
          <h3 style="font-size:1.05rem; margin-bottom:0.25rem;">IoT & Télémétrie</h3>
          <p class="text-muted" style="font-size:0.85rem;">Balises GPS connectées, SIM808, ThingsBoard, MQTT</p>
        </div>
        <div class="card">
          <h3 style="font-size:1.05rem; margin-bottom:0.25rem;">Développement Web & Logiciel</h3>
          <p class="text-muted" style="font-size:0.85rem;">HTML/CSS/JS, PHP, Python/Django, MySQL, architectures robustes</p>
        </div>
      </div>

      <div>
        <h2 style="font-size:2.2rem; font-weight:900; margin-bottom:1.25rem;">
          À propos<span class="text-gold">.</span>
        </h2>
        <p class="text-soft" style="margin-bottom:1rem;">
          Élève Technicien Supérieur en fin de cycle EIT (Électronique, Informatique et Télécommunications) à l'École Supérieure d'Industrie (INP-HB Yamoussoukro). Fort de stages d'application en sécurité incendie (système PACIFIC / SSI), de pratique du développement web et de 2 ans d'apprentissage en atelier électromécanique, j'associe la rigueur du terrain à la précision du code.
        </p>
        <div class="grid-3" style="margin-top:2rem; padding-top:1.5rem; border-top:1px solid var(--border-gold);">
          <div>
            <div style="font-size:1.75rem; font-weight:900;">05 <span class="text-gold">+</span></div>
            <div class="text-muted" style="font-size:0.8rem;">Projets Réalisés</div>
          </div>
          <div>
            <div style="font-size:1.75rem; font-weight:900;">100 <span class="text-gold">%</span></div>
            <div class="text-muted" style="font-size:0.8rem;">Rigueur & Fiabilité</div>
          </div>
          <div>
            <div style="font-size:1.75rem; font-weight:900;">03 <span class="text-gold">+</span></div>
            <div class="text-muted" style="font-size:0.8rem;">Années de Terrain</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- FEATURED PROJECTS -->
  <section class="section section-alt">
    <div class="container">
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-end; gap:1rem; margin-bottom:2.5rem;">
        <div>
          <h2 style="font-size:2rem; font-weight:900;">Projets<span class="text-gold">.</span></h2>
          <p class="text-muted" style="font-size:0.9rem;">Aperçu de mes réalisations techniques avec fiches complètes</p>
        </div>
        <a href="projets.php" class="btn btn-outline">Voir tous les projets →</a>
      </div>

      <div class="grid-3">
        <?php foreach ($featuredProjects as $p): ?>
          <article class="card project-card">
            <div>
              <div class="project-thumb">
                <img src="<?php echo htmlspecialchars($p['image']); ?>" alt="<?php echo htmlspecialchars($p['title']); ?>" loading="lazy">
              </div>
              <div class="project-body">
                <span class="badge" style="margin-bottom:0.75rem;"><?php echo htmlspecialchars($p['categoryLabel']); ?></span>
                <h3 style="font-size:1.15rem; font-weight:800; margin-bottom:0.4rem;"><?php echo htmlspecialchars($p['title']); ?></h3>
                <p class="text-muted" style="font-size:0.85rem;"><?php echo htmlspecialchars($p['summary']); ?></p>
              </div>
            </div>
            <div class="project-footer">
              <a href="projet-detail.php?id=<?php echo urlencode($p['id']); ?>" class="btn btn-outline" style="width:100%;">
                Voir le projet →
              </a>
            </div>
          </article>
        <?php endforeach; ?>
      </div>
    </div>
  </section>

  <!-- FEATURED EXPERIENCES -->
  <section class="section">
    <div class="container">
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-end; gap:1rem; margin-bottom:2.5rem;">
        <div>
          <h2 style="font-size:2rem; font-weight:900;">Stages & Expériences<span class="text-gold">.</span></h2>
          <p class="text-muted" style="font-size:0.9rem;">Immersion professionnelle en entreprise et pratique terrain</p>
        </div>
        <a href="stages.php" class="btn btn-outline">Consulter les détails →</a>
      </div>

      <div class="grid-2">
        <?php foreach ($featuredExperiences as $exp): ?>
          <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem; gap:0.5rem; flex-wrap:wrap;">
              <span class="badge"><?php echo htmlspecialchars($exp['badge']); ?></span>
              <span class="text-muted" style="font-size:0.8rem;"><?php echo htmlspecialchars($exp['period']); ?></span>
            </div>
            <h3 style="font-size:1.2rem; font-weight:800; margin-bottom:0.25rem;"><?php echo htmlspecialchars($exp['role']); ?></h3>
            <div class="text-gold" style="font-size:0.85rem; font-weight:700; margin-bottom:0.75rem;">
              <?php echo htmlspecialchars($exp['company']); ?> • <?php echo htmlspecialchars($exp['location']); ?>
            </div>
            <p class="text-soft" style="font-size:0.88rem; margin-bottom:1rem;"><?php echo htmlspecialchars($exp['description']); ?></p>
            <div style="display:flex; flex-wrap:wrap; gap:0.4rem;">
              <?php foreach ($exp['technologies'] as $t): ?>
                <span class="pill"><?php echo htmlspecialchars($t); ?></span>
              <?php endforeach; ?>
            </div>
          </div>
        <?php endforeach; ?>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="section section-alt" style="text-align:center;">
    <div class="container" style="max-width:760px;">
      <h2 style="font-size:2rem; font-weight:900; margin-bottom:0.75rem;">
        À la recherche d'un Technicien Supérieur EIT rigoureux ?
      </h2>
      <p class="text-muted" style="margin-bottom:2rem;">
        Disponible pour un stage d'application de fin de cycle, une opportunité professionnelle ou un projet technique.
      </p>
      <div style="display:flex; justify-content:center; gap:1rem; flex-wrap:wrap;">
        <a href="contact.php" class="btn btn-gold">Me contacter</a>
        <a href="<?php echo $profile['cvPdf']; ?>" download class="btn btn-outline">Télécharger CV (PDF)</a>
      </div>
    </div>
  </section>
</main>

<?php include 'includes/footer.php'; ?>
