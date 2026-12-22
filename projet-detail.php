<?php
require_once 'includes/data.php';
$id = isset($_GET['id']) ? $_GET['id'] : '';
$project = null;
foreach ($projects as $p) {
    if ($p['id'] === $id) {
        $project = $p;
        break;
    }
}

$pageTitle = $project ? $project['title'] . ' | Koné Hamed' : 'Projet introuvable';
$activePage = 'projects';
include 'includes/header.php';
?>

<main class="page-wrapper">
  <div class="container" style="max-width:1040px;">
    <div style="margin-bottom:2rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:1rem;">
      <a href="projets.php" class="btn btn-outline" style="padding:0.45rem 1rem; font-size:0.8rem;">
        ← Retour aux projets
      </a>
      <?php if ($project): ?>
        <span class="text-muted" style="font-size:0.8rem;">
          Projets &nbsp;/&nbsp; <span class="text-gold"><?php echo htmlspecialchars($project['categoryLabel']); ?></span>
        </span>
      <?php endif; ?>
    </div>

    <?php if (!$project): ?>
      <div class="card" style="text-align:center; padding:3rem;">
        <h1 style="font-size:1.75rem; margin-bottom:0.5rem;">Projet introuvable</h1>
        <p class="text-muted" style="margin-bottom:1.5rem;">Le projet demandé n'existe pas ou a été déplacé.</p>
        <a href="projets.php" class="btn btn-gold">Voir tous les projets</a>
      </div>
    <?php else: ?>
      <!-- En-tête éditorial -->
      <div style="margin-bottom:2.5rem;">
        <div style="display:flex; align-items:center; gap:0.75rem; flex-wrap:wrap; margin-bottom:0.85rem;">
          <span class="badge"><?php echo htmlspecialchars($project['categoryLabel']); ?></span>
          <span class="pill"><?php echo htmlspecialchars($project['status']); ?></span>
        </div>

        <h1 style="font-size:clamp(2rem, 4.5vw, 2.8rem); font-weight:900; line-height:1.15; margin-bottom:0.6rem;">
          <?php echo htmlspecialchars($project['title']); ?>
        </h1>

        <p class="text-gold" style="font-weight:700; font-size:1rem; margin-bottom:0.9rem;">
          <?php echo htmlspecialchars($project['subtitle']); ?>
        </p>

        <p class="text-muted" style="font-size:0.96rem; max-width:760px; margin-bottom:1.5rem;">
          <?php echo htmlspecialchars($project['summary']); ?>
        </p>

        <?php if (!empty($project['demoUrl'])): ?>
          <div style="margin-bottom:1.75rem;">
            <a href="<?php echo htmlspecialchars($project['demoUrl']); ?>" target="_blank" class="btn btn-gold">
              Accéder au projet en direct →
            </a>
          </div>
        <?php endif; ?>

        <?php if (!empty($project['gallery']) && count($project['gallery']) > 1): ?>
          <div class="grid-2" style="margin-bottom:1.75rem;">
            <?php foreach ($project['gallery'] as $img): ?>
              <div style="border-radius:1rem; overflow:hidden; border:1px solid var(--border-subtle); max-height:360px;">
                <img src="<?php echo htmlspecialchars($img); ?>" alt="<?php echo htmlspecialchars($project['title']); ?>" style="width:100%; height:100%; object-fit:cover;">
              </div>
            <?php endforeach; ?>
          </div>
        <?php elseif (!empty($project['image'])): ?>
          <div style="border-radius:1rem; overflow:hidden; border:1px solid var(--border-subtle); margin-bottom:1.75rem; max-height:440px; <?php echo (!empty($project['imageFit']) && $project['imageFit'] === 'contain') ? 'background:#ffffff; padding:1rem;' : ''; ?>">
            <img src="<?php echo htmlspecialchars($project['image']); ?>" alt="<?php echo htmlspecialchars($project['title']); ?>" style="width:100%; height:100%; <?php echo (!empty($project['imageFit']) && $project['imageFit'] === 'contain') ? 'object-fit:contain;' : 'object-fit:cover;'; ?>">
          </div>
        <?php endif; ?>

        <!-- Métriques -->
        <div style="display:flex; flex-wrap:wrap; gap:2.5rem; padding-top:0.5rem;">
          <?php foreach ($project['metrics'] as $m): ?>
            <div>
              <div class="text-gold" style="font-size:1.45rem; font-weight:900;"><?php echo htmlspecialchars($m['value']); ?></div>
              <div class="text-muted" style="font-size:0.8rem;"><?php echo htmlspecialchars($m['label']); ?></div>
            </div>
          <?php endforeach; ?>
        </div>
      </div>

      <!-- Sections éditoriales -->
      <section class="parcours-section">
        <div class="parcours-label">CONTEXTE</div>
        <div class="text-soft" style="font-size:0.95rem; line-height:1.7;">
          <?php echo htmlspecialchars($project['context']); ?>
        </div>
      </section>

      <section class="parcours-section">
        <div class="parcours-label">PROBLÉMATIQUE</div>
        <div class="text-soft" style="font-size:0.95rem; line-height:1.7;">
          <?php echo htmlspecialchars($project['problem']); ?>
        </div>
      </section>

      <section class="parcours-section">
        <div class="parcours-label">SOLUTION &amp; STACK</div>
        <div>
          <p class="text-soft" style="font-size:0.95rem; line-height:1.7; margin-bottom:1.25rem;">
            <?php echo htmlspecialchars($project['solution']); ?>
          </p>
          <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
            <?php foreach ($project['technologies'] as $t): ?>
              <span class="pill"><?php echo htmlspecialchars($t); ?></span>
            <?php endforeach; ?>
          </div>
        </div>
      </section>

      <section class="parcours-section">
        <div class="parcours-label">RÉSULTATS</div>
        <ul class="parcours-bullets" style="grid-template-columns:1fr; margin-top:0;">
          <?php foreach ($project['results'] as $r): ?>
            <li><?php echo htmlspecialchars($r); ?></li>
          <?php endforeach; ?>
        </ul>
      </section>
    <?php endif; ?>
  </div>
</main>

<?php include 'includes/footer.php'; ?>
