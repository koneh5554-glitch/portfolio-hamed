<?php
require_once 'includes/data.php';
$pageTitle = 'Projets | Koné Hamed';
$activePage = 'projects';
include 'includes/header.php';
?>

<main class="page-wrapper">
  <div class="container">
    <div style="text-align:center; max-width:720px; margin:0 auto 2.5rem;">
      <span class="badge" style="margin-bottom:0.75rem;">Catalogue des Réalisations</span>
      <h1 style="font-size:2.5rem; font-weight:900; margin-bottom:0.75rem;">Mes Projets Techniques</h1>
      <p class="text-muted">Robotique autonome, télémétrie IoT, développement web, administration Linux et sécurité incendie.</p>
    </div>

    <!-- Filtres & Recherche -->
    <div class="card" style="margin-bottom:2rem;">
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:1rem; margin-bottom:1rem;">
        <input type="text" id="projectSearch" class="form-control" style="max-width:340px;" placeholder="Rechercher un projet ou une techno...">
        <span id="resultCount" class="text-muted" style="font-size:0.85rem; font-weight:600;"><?php echo count($projects); ?> projet(s) trouvé(s)</span>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
        <button type="button" data-filter="all" class="btn btn-gold" style="padding:0.45rem 0.9rem; font-size:0.8rem;">Tous</button>
        <button type="button" data-filter="embedded" class="btn btn-outline" style="padding:0.45rem 0.9rem; font-size:0.8rem;">Embarqué</button>
        <button type="button" data-filter="iot" class="btn btn-outline" style="padding:0.45rem 0.9rem; font-size:0.8rem;">IoT</button>
        <button type="button" data-filter="web" class="btn btn-outline" style="padding:0.45rem 0.9rem; font-size:0.8rem;">Web</button>
        <button type="button" data-filter="electronics" class="btn btn-outline" style="padding:0.45rem 0.9rem; font-size:0.8rem;">Électronique</button>
        <button type="button" data-filter="networks" class="btn btn-outline" style="padding:0.45rem 0.9rem; font-size:0.8rem;">Réseaux</button>
      </div>
    </div>

    <!-- Grille -->
    <div class="grid-3">
      <?php foreach ($projects as $p):
        $searchBlob = $p['title'] . ' ' . $p['subtitle'] . ' ' . $p['summary'] . ' ' . implode(' ', $p['technologies']);
      ?>
        <article class="card project-card project-item"
                 data-category="<?php echo htmlspecialchars($p['category']); ?>"
                 data-search="<?php echo htmlspecialchars($searchBlob); ?>">
          <div>
            <div class="project-thumb" <?php echo (!empty($p['imageFit']) && $p['imageFit'] === 'contain') ? 'style="background:#ffffff; padding:0.5rem;"' : ''; ?>>
              <img src="<?php echo htmlspecialchars($p['image']); ?>" alt="<?php echo htmlspecialchars($p['title']); ?>" loading="lazy" <?php echo (!empty($p['imageFit']) && $p['imageFit'] === 'contain') ? 'style="object-fit:contain;"' : ''; ?>>
            </div>
            <div class="project-body">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.65rem;">
                <span class="badge"><?php echo htmlspecialchars($p['categoryLabel']); ?></span>
                <span class="text-muted" style="font-size:0.75rem;"><?php echo htmlspecialchars($p['status']); ?></span>
              </div>
              <h3 style="font-size:1.15rem; font-weight:800; margin-bottom:0.4rem;"><?php echo htmlspecialchars($p['title']); ?></h3>
              <p class="text-muted" style="font-size:0.85rem; margin-bottom:1rem;"><?php echo htmlspecialchars($p['summary']); ?></p>
              <div style="display:flex; flex-wrap:wrap; gap:0.35rem;">
                <?php foreach (array_slice($p['technologies'], 0, 4) as $t): ?>
                  <span class="pill"><?php echo htmlspecialchars($t); ?></span>
                <?php endforeach; ?>
              </div>
            </div>
          </div>
          <div class="project-footer">
            <a href="projet-detail.php?id=<?php echo urlencode($p['id']); ?>" class="btn btn-outline" style="width:100%;">
              Voir la fiche détaillée →
            </a>
          </div>
        </article>
      <?php endforeach; ?>
    </div>
  </div>
</main>

<?php include 'includes/footer.php'; ?>
