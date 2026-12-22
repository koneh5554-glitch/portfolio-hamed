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
  <div class="container" style="max-width:960px;">
    <div style="margin-bottom:1.5rem;">
      <a href="projets.php" class="text-muted" style="font-size:0.88rem; font-weight:600;">← Retour aux projets</a>
    </div>

    <?php if (!$project): ?>
      <div class="card" style="text-align:center; padding:3rem;">
        <h1 style="font-size:1.75rem; margin-bottom:0.5rem;">Projet introuvable</h1>
        <p class="text-muted" style="margin-bottom:1.5rem;">Le projet demandé n'existe pas ou a été déplacé.</p>
        <a href="projets.php" class="btn btn-gold">Voir tous les projets</a>
      </div>
    <?php else: ?>
      <div class="card" style="margin-bottom:1.5rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem;">
          <span class="badge"><?php echo htmlspecialchars($project['categoryLabel']); ?></span>
          <span class="pill"><?php echo htmlspecialchars($project['status']); ?></span>
        </div>
        <h1 style="font-size:2.1rem; font-weight:900; margin-bottom:0.5rem;"><?php echo htmlspecialchars($project['title']); ?></h1>
        <p class="text-gold" style="font-weight:700; margin-bottom:1rem;"><?php echo htmlspecialchars($project['subtitle']); ?></p>
        <p class="text-soft" style="margin-bottom:1.5rem;"><?php echo htmlspecialchars($project['summary']); ?></p>

        <?php if (!empty($project['demoUrl'])): ?>
          <div style="margin-bottom:1.5rem;">
            <a href="<?php echo htmlspecialchars($project['demoUrl']); ?>" target="_blank" class="btn btn-gold">
              Accéder au projet en direct →
            </a>
          </div>
        <?php endif; ?>

        <?php if (!empty($project['gallery']) && count($project['gallery']) > 1): ?>
          <div class="grid-2" style="margin-bottom:1.5rem;">
            <?php foreach ($project['gallery'] as $img): ?>
              <div style="border-radius:1rem; overflow:hidden; border:1px solid var(--border-subtle); max-height:360px;">
                <img src="<?php echo htmlspecialchars($img); ?>" alt="<?php echo htmlspecialchars($project['title']); ?>" style="width:100%; height:100%; object-fit:cover;">
              </div>
            <?php endforeach; ?>
          </div>
        <?php elseif (!empty($project['image'])): ?>
          <div style="border-radius:1rem; overflow:hidden; border:1px solid var(--border-subtle); margin-bottom:1.5rem; max-height:420px;">
            <img src="<?php echo htmlspecialchars($project['image']); ?>" alt="<?php echo htmlspecialchars($project['title']); ?>" style="width:100%; height:100%; object-fit:cover;">
          </div>
        <?php endif; ?>

        <div class="grid-2">
          <?php foreach ($project['metrics'] as $m): ?>
            <div style="background:var(--bg-input); border:1px solid var(--border-gold); border-radius:0.85rem; padding:0.9rem; text-align:center;">
              <div class="text-gold" style="font-size:1.25rem; font-weight:900;"><?php echo htmlspecialchars($m['value']); ?></div>
              <div class="text-muted" style="font-size:0.78rem;"><?php echo htmlspecialchars($m['label']); ?></div>
            </div>
          <?php endforeach; ?>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:1.5rem;">
        <div class="card">
          <h3 style="font-size:0.9rem; text-transform:uppercase; color:var(--gold-400); margin-bottom:0.6rem;">Contexte</h3>
          <p class="text-soft" style="font-size:0.9rem;"><?php echo htmlspecialchars($project['context']); ?></p>
        </div>
        <div class="card">
          <h3 style="font-size:0.9rem; text-transform:uppercase; color:var(--gold-400); margin-bottom:0.6rem;">Problématique</h3>
          <p class="text-soft" style="font-size:0.9rem;"><?php echo htmlspecialchars($project['problem']); ?></p>
        </div>
      </div>

      <div class="card" style="margin-bottom:1.5rem;">
        <h3 style="font-size:0.9rem; text-transform:uppercase; color:var(--gold-400); margin-bottom:0.6rem;">Solution & Architecture</h3>
        <p class="text-soft" style="font-size:0.92rem; margin-bottom:1.25rem;"><?php echo htmlspecialchars($project['solution']); ?></p>
        <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
          <?php foreach ($project['technologies'] as $t): ?>
            <span class="pill"><?php echo htmlspecialchars($t); ?></span>
          <?php endforeach; ?>
        </div>
      </div>

      <div class="card">
        <h3 style="font-size:0.9rem; text-transform:uppercase; color:var(--gold-400); margin-bottom:0.75rem;">Résultats obtenus</h3>
        <ul style="list-style:none; display:flex; flex-direction:column; gap:0.6rem;">
          <?php foreach ($project['results'] as $r): ?>
            <li class="text-soft" style="font-size:0.9rem;">✓ <?php echo htmlspecialchars($r); ?></li>
          <?php endforeach; ?>
        </ul>
      </div>
    <?php endif; ?>
  </div>
</main>

<?php include 'includes/footer.php'; ?>
