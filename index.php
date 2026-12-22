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
        <div class="hero-hello">
          Hello <span class="text-gold">.</span>
        </div>

        <div class="hero-sub">
          <span class="hero-line"></span>
          <span data-i18n="hero_im">Je suis Hamed</span>
        </div>

        <h1 class="hero-title" data-i18n="hero_title">Technicien Supérieur</h1>
        <div class="hero-subtitle" data-i18n="hero_subtitle">EIT & Développeur Informatique</div>

        <p class="hero-desc" data-i18n="hero_desc">
          Élève Technicien Supérieur à l'INP-HB (ESI). Je conçois et développe des solutions concrètes associant systèmes embarqués, IoT et programmation logicielle.
        </p>

        <div class="hero-actions">
          <a href="contact.php" class="btn btn-gold" data-i18n="btn_contact">Me contacter</a>
          <a href="<?php echo $profile['cvPdf']; ?>" download class="btn btn-outline" data-i18n="btn_cv">Mon CV (PDF)</a>
        </div>

        <div class="hero-socials">
          <span class="social-label" data-i18n="label_networks">RÉSEAUX :</span>
          <a href="<?php echo $profile['github']; ?>" target="_blank" class="pill" style="display:inline-flex; align-items:center; gap:0.4rem;">
            GitHub
          </a>
          <a href="<?php echo $profile['linkedin']; ?>" target="_blank" class="pill" style="display:inline-flex; align-items:center; gap:0.4rem;">
            LinkedIn
          </a>
          <a href="https://wa.me/<?php echo $profile['whatsapp']; ?>" target="_blank" class="pill" style="display:inline-flex; align-items:center; gap:0.4rem; border-color:rgba(34, 197, 94, 0.4); color:#4ade80;">
            WhatsApp
          </a>
        </div>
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
          <div class="project-visual" <?php echo (!empty($p['imageFit']) && $p['imageFit'] === 'contain') ? 'style="background:#ffffff; padding:0.75rem;"' : ''; ?>>
            <?php if (!empty($p['gallery']) && count($p['gallery']) > 1): ?>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.35rem; width:100%; height:100%;">
                <?php foreach ($p['gallery'] as $img): ?>
                  <img src="<?php echo htmlspecialchars($img); ?>" alt="<?php echo htmlspecialchars($p['title']); ?>" loading="lazy" style="width:100%; height:100%; object-fit:cover;">
                <?php endforeach; ?>
              </div>
            <?php else: ?>
              <img src="<?php echo htmlspecialchars($p['image']); ?>" alt="<?php echo htmlspecialchars($p['title']); ?>" loading="lazy" <?php echo (!empty($p['imageFit']) && $p['imageFit'] === 'contain') ? 'style="object-fit:contain;"' : ''; ?>>
            <?php endif; ?>
          </div>
          <div>
            <span class="project-num"><?php echo $num; ?></span>
            <h3 style="font-size:1.45rem; font-weight:800; margin-bottom:0.6rem;"><?php echo htmlspecialchars($p['title']); ?></h3>
            <p class="text-muted" style="font-size:0.94rem; margin-bottom:1.25rem;"><?php echo htmlspecialchars($p['summary']); ?></p>
            <a href="projet-detail.php?id=<?php echo urlencode($p['id']); ?>" style="font-weight:700; font-size:0.88rem; color:#ffffff;">
              Voir le projet →
            </a>
          </div>
        </div>
      <?php endforeach; ?>

      <div style="text-align:center; margin-top:1.5rem;">
        <a href="projets.php" class="btn btn-outline">Voir tous les projets →</a>
      </div>
    </div>
  </section>

  <!-- CONTACT RAPIDE -->
  <section class="section" style="text-align:center;">
    <div class="container">
      <h2 style="font-size:2rem; font-weight:900; margin-bottom:0.5rem;">Contact</h2>
      <p class="text-muted" style="font-size:0.92rem; margin-bottom:1rem;">
        Retrouvez-moi sur GitHub et LinkedIn.
      </p>
      <p class="text-muted" style="font-size:0.88rem;">
        <a href="mailto:<?php echo $profile['email']; ?>"><?php echo $profile['email']; ?></a>
        &nbsp;•&nbsp;
        <a href="tel:<?php echo str_replace(' ', '', $profile['phone']); ?>"><?php echo $profile['phone']; ?></a>
      </p>
    </div>
  </section>
</main>

<?php include 'includes/footer.php'; ?>
