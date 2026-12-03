<?php
require_once 'includes/data.php';
$pageTitle = 'À propos | Koné Hamed';
$activePage = 'about';
include 'includes/header.php';
?>

<main class="page-wrapper">
  <div class="container" style="max-width:1000px;">
    <div style="text-align:center; margin-bottom:3rem;">
      <span class="badge" style="margin-bottom:0.75rem;">Profil, Formation & Compétences</span>
      <h1 style="font-size:2.5rem; font-weight:900; margin-bottom:0.75rem;">Parcours & Savoir-Faire</h1>
      <p class="text-muted"><?php echo htmlspecialchars($profile['title']); ?></p>
    </div>

    <div class="card" style="margin-bottom:2rem;">
      <div style="display:grid; grid-template-columns: 1fr; gap:1.5rem;">
        <div>
          <span class="badge" style="margin-bottom:0.75rem;"><?php echo htmlspecialchars($profile['school']); ?></span>
          <h2 style="font-size:1.5rem; font-weight:800; margin-bottom:1rem;">
            Une vision transverse : Logiciel, Électronique & Réseaux
          </h2>
          <p class="text-soft" style="margin-bottom:0.75rem;">
            Élève Technicien Supérieur en Électronique, Informatique et Télécommunications à l'École Supérieure d'Industrie (INP-HB Yamoussoukro), je conçois des systèmes qui relient le monde matériel (capteurs, microcontrôleurs, automates, SSI) au monde logiciel (applications web, bases de données, supervision IoT).
          </p>
          <p class="text-muted" style="font-size:0.9rem;">
            Mon expérience pratique en sécurité incendie, en développement web et en électromécanique me permet d'aborder chaque projet avec pragmatisme, méthode et efficacité.
          </p>
        </div>
      </div>
    </div>

    <h2 style="font-size:1.6rem; font-weight:900; margin-bottom:1.25rem;">Formation Académique</h2>
    <div class="grid-2" style="margin-bottom:2.5rem;">
      <div class="card">
        <span class="badge" style="margin-bottom:0.6rem;">2024 - 2026</span>
        <h3 style="font-size:1.15rem; font-weight:800;">Technicien Supérieur en EIT</h3>
        <p class="text-gold" style="font-size:0.85rem; font-weight:700; margin-bottom:0.5rem;">INP-HB Yamoussoukro — ESI</p>
        <p class="text-muted" style="font-size:0.85rem;">Électronique, Informatique Industrielle, Réseaux & Télécommunications.</p>
      </div>
      <div class="card">
        <span class="badge" style="margin-bottom:0.6rem;">2024</span>
        <h3 style="font-size:1.15rem; font-weight:800;">Baccalauréat Série C</h3>
        <p class="text-gold" style="font-size:0.85rem; font-weight:700; margin-bottom:0.5rem;">Lycée Municipal Djibo Sounkalo</p>
        <p class="text-muted" style="font-size:0.85rem;">Mathématiques et Sciences Physiques.</p>
      </div>
    </div>

    <h2 style="font-size:1.6rem; font-weight:900; margin-bottom:1.25rem;">Compétences Techniques</h2>
    <div class="grid-2" style="margin-bottom:2.5rem;">
      <div class="card">
        <h3 style="font-size:1.05rem; font-weight:800; margin-bottom:0.75rem;">Développement Web & Logiciel</h3>
        <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
          <span class="pill">HTML5 / CSS3</span>
          <span class="pill">JavaScript</span>
          <span class="pill">PHP</span>
          <span class="pill">Python / Django</span>
          <span class="pill">MySQL</span>
          <span class="pill">Git / GitHub</span>
        </div>
      </div>
      <div class="card">
        <h3 style="font-size:1.05rem; font-weight:800; margin-bottom:0.75rem;">Électronique, IoT & Réseaux</h3>
        <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
          <span class="pill">Arduino / ESP32</span>
          <span class="pill">MQTT / ThingsBoard</span>
          <span class="pill">SSI PACIFIC</span>
          <span class="pill">Linux / Apache</span>
          <span class="pill">Câblage & Diagnostic</span>
        </div>
      </div>
    </div>

    <div class="card" style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:1rem;">
      <div>
        <h3 style="font-size:1.25rem; font-weight:800; margin-bottom:0.25rem;">Télécharger mon Curriculum Vitæ</h3>
        <p class="text-muted" style="font-size:0.85rem;">Disponible aux formats PDF et Word.</p>
      </div>
      <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
        <a href="<?php echo $profile['cvPdf']; ?>" download class="btn btn-gold">Télécharger PDF</a>
        <a href="<?php echo $profile['cvDocx']; ?>" download class="btn btn-outline">Format DOCX</a>
      </div>
    </div>
  </div>
</main>

<?php include 'includes/footer.php'; ?>
