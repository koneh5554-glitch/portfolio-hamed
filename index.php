<?php
require_once 'includes/data.php';
$pageTitle = 'Koné Hamed | Technicien Supérieur EIT';
$activePage = 'home';
include 'includes/header.php';

$featuredProjects = array_slice($projects, 0, 3);
?>

<main>
  <!-- HERO -->
  <section class="hero">
    <div class="container hero-grid">
      <div>
        <div class="hero-greeting">Bonjour, je suis</div>
        <h1 class="hero-title">Koné Hamed</h1>
        <p class="hero-desc">
          Technicien Supérieur en Électronique, Informatique et Télécommunications à l'INP-HB. Je conçois des systèmes connectés, des applications web et des solutions embarquées.
        </p>
        <a href="contact.php" class="btn btn-gold">Me contacter</a>
      </div>

      <div>
        <div class="portrait-frame">
          <img src="assets/img/avatar.png" alt="Koné Hamed">
        </div>
      </div>
    </div>
  </section>

  <!-- MES PROJETS (ZIGZAG) -->
  <section class="section">
    <div class="container">
      <h2 style="text-align:center; font-size:2rem; font-weight:900; margin-bottom:3.5rem;">
        Mes projets
      </h2>

      <?php foreach ($featuredProjects as $index => $p):
        $num = str_pad($index + 1, 2, '0', STR_PAD_LEFT);
        $isReverse = ($index % 2 === 1);
      ?>
        <div class="project-row <?php echo $isReverse ? 'reverse' : ''; ?>">
          <div class="project-visual">
            <img src="<?php echo htmlspecialchars($p['image']); ?>" alt="<?php echo htmlspecialchars($p['title']); ?>" loading="lazy">
          </div>
          <div>
            <span class="project-num"><?php echo $num; ?></span>
            <h3 style="font-size:1.5rem; font-weight:800; margin-bottom:0.65rem;"><?php echo htmlspecialchars($p['title']); ?></h3>
            <p class="text-muted" style="font-size:0.95rem; margin-bottom:1.25rem;"><?php echo htmlspecialchars($p['summary']); ?></p>
            <a href="projet-detail.php?id=<?php echo urlencode($p['id']); ?>" style="font-weight:700; font-size:0.88rem; color:#ffffff;">
              Voir le projet →
            </a>
          </div>
        </div>
      <?php endforeach; ?>

      <div style="text-align:center; margin-top:2rem;">
        <a href="projets.php" class="btn btn-outline">Voir tous les projets →</a>
      </div>
    </div>
  </section>

  <!-- CONTACT RAPIDE -->
  <section class="section" style="text-align:center;">
    <div class="container">
      <h2 style="font-size:2rem; font-weight:900; margin-bottom:0.75rem;">Contact</h2>
      <p class="text-muted" style="font-size:0.92rem;">
        <a href="mailto:<?php echo $profile['email']; ?>"><?php echo $profile['email']; ?></a>
        &nbsp;•&nbsp;
        <a href="tel:<?php echo str_replace(' ', '', $profile['phone']); ?>"><?php echo $profile['phone']; ?></a>
        &nbsp;•&nbsp;
        <a href="<?php echo $profile['github']; ?>" target="_blank">github.com/koneh5554-glitch</a>
      </p>
    </div>
  </section>
</main>

<?php include 'includes/footer.php'; ?>
