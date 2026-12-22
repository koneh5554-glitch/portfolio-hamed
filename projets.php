<?php
require_once 'includes/data.php';
$pageTitle = 'Projets | Koné Hamed';
$activePage = 'projects';
include 'includes/header.php';
?>

<main class="page-wrapper">
  <div class="container">
    <!-- En-tête -->
    <div style="margin-bottom:2rem;">
      <h1 style="font-size:clamp(2.2rem, 5vw, 3.2rem); font-weight:900; line-height:1.1; margin-bottom:0.5rem;">
        Mes <span class="text-gold">projets</span>
      </h1>
      <p class="text-muted" style="font-size:0.95rem; margin-bottom:1.5rem;">
        Électronique, systèmes embarqués, IoT, réseaux et développement web.
      </p>

      <!-- Filtres & Recherche -->
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:1rem;">
        <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
          <button type="button" data-filter="all" class="btn btn-gold" style="padding:0.45rem 1rem; font-size:0.8rem;">Tous</button>
          <button type="button" data-filter="embedded" class="btn btn-outline" style="padding:0.45rem 1rem; font-size:0.8rem;">Embarqué</button>
          <button type="button" data-filter="iot" class="btn btn-outline" style="padding:0.45rem 1rem; font-size:0.8rem;">IoT</button>
          <button type="button" data-filter="web" class="btn btn-outline" style="padding:0.45rem 1rem; font-size:0.8rem;">Développement Web</button>
          <button type="button" data-filter="electronics" class="btn btn-outline" style="padding:0.45rem 1rem; font-size:0.8rem;">Électronique & SSI</button>
          <button type="button" data-filter="networks" class="btn btn-outline" style="padding:0.45rem 1rem; font-size:0.8rem;">Réseaux</button>
        </div>

        <input type="text" id="projectSearch" class="form-control" style="max-width:260px; padding:0.5rem 0.9rem;" placeholder="Rechercher...">
      </div>
    </div>

    <!-- Timeline Projets -->
    <div class="projects-timeline">
      <?php foreach ($projects as $index => $p):
        $num = str_pad($index + 1, 2, '0', STR_PAD_LEFT);
        $isReverse = ($index % 2 === 1);
        $searchBlob = $p['title'] . ' ' . $p['subtitle'] . ' ' . $p['summary'] . ' ' . implode(' ', $p['technologies']);
      ?>
        <article class="timeline-item project-item <?php echo $isReverse ? 'reverse' : ''; ?>"
                 data-category="<?php echo htmlspecialchars($p['category']); ?>"
                 data-search="<?php echo htmlspecialchars($searchBlob); ?>">
          <span class="timeline-node"></span>

          <div class="timeline-visual">
            <div class="timeline-window">
              <div class="timeline-window-bar">
                <span class="dot dot-r"></span>
                <span class="dot dot-y"></span>
                <span class="dot dot-g"></span>
                <span style="margin-left:0.4rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                  <?php echo htmlspecialchars($p['title']); ?>
                </span>
              </div>
              <div class="timeline-window-body" <?php echo (!empty($p['imageFit']) && $p['imageFit'] === 'contain') ? 'style="background:#ffffff; padding:0.5rem;"' : ''; ?>>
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
            </div>
          </div>

          <div class="timeline-content">
            <div style="display:flex; align-items:center; gap:0.6rem; margin-bottom:0.65rem;">
              <span class="badge"><?php echo $num; ?></span>
              <span class="text-muted" style="font-size:0.8rem; font-weight:600;"><?php echo htmlspecialchars($p['categoryLabel']); ?></span>
            </div>

            <h2 style="font-size:1.55rem; font-weight:800; margin-bottom:0.55rem;">
              <?php echo htmlspecialchars($p['title']); ?>
            </h2>

            <p class="text-muted" style="font-size:0.92rem; margin-bottom:1rem;">
              <?php echo htmlspecialchars($p['summary']); ?>
            </p>

            <div style="display:flex; flex-wrap:wrap; gap:0.4rem; margin-bottom:1.15rem;">
              <?php foreach (array_slice($p['technologies'], 0, 4) as $t): ?>
                <span class="pill"><?php echo htmlspecialchars($t); ?></span>
              <?php endforeach; ?>
            </div>

            <a href="projet-detail.php?id=<?php echo urlencode($p['id']); ?>" class="text-gold" style="font-weight:700; font-size:0.88rem;">
              ▸ Voir le détail →
            </a>
          </div>
        </article>
      <?php endforeach; ?>
    </div>
  </div>
</main>

<?php include 'includes/footer.php'; ?>
