<?php
require_once 'includes/data.php';
$pageTitle = 'Stages & Expériences | Koné Hamed';
$activePage = 'experience';
include 'includes/header.php';
?>

<main class="page-wrapper">
  <div class="container" style="max-width:920px;">
    <div style="text-align:center; margin-bottom:3.5rem;">
      <span class="badge" style="margin-bottom:0.75rem;">Immersion & Pratique Terrain</span>
      <h1 style="font-size:2.4rem; font-weight:900; margin-bottom:0.6rem;">Stages & Expériences</h1>
      <p class="text-muted">De la sécurité incendie industrielle au développement web et à l'électromécanique.</p>
    </div>

    <div style="display:flex; flex-direction:column; gap:1.75rem;">
      <?php foreach ($experiences as $index => $exp):
        $num = str_pad($index + 1, 2, '0', STR_PAD_LEFT);
      ?>
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.75rem; margin-bottom:0.9rem;">
            <div>
              <span class="project-num"><?php echo $num; ?> — <?php echo htmlspecialchars($exp['badge']); ?></span>
              <h2 style="font-size:1.3rem; font-weight:800;"><?php echo htmlspecialchars($exp['role']); ?></h2>
              <div class="text-gold" style="font-size:0.88rem; font-weight:700;">
                <?php echo htmlspecialchars($exp['company']); ?> • <?php echo htmlspecialchars($exp['location']); ?>
              </div>
            </div>
            <span class="pill"><?php echo htmlspecialchars($exp['period']); ?></span>
          </div>

          <p class="text-muted" style="margin-bottom:1.25rem; font-size:0.92rem;"><?php echo htmlspecialchars($exp['description']); ?></p>

          <ul style="list-style:none; display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:0.65rem; margin-bottom:1.25rem;">
            <?php foreach ($exp['tasks'] as $task): ?>
              <li style="background:var(--bg-input); border:1px solid var(--border-subtle); padding:0.75rem; border-radius:0.75rem; font-size:0.84rem; color:var(--text-soft);">
                ✓ <?php echo htmlspecialchars($task); ?>
              </li>
            <?php endforeach; ?>
          </ul>

          <div style="display:flex; flex-wrap:wrap; gap:0.45rem;">
            <?php foreach ($exp['technologies'] as $t): ?>
              <span class="pill"><?php echo htmlspecialchars($t); ?></span>
            <?php endforeach; ?>
          </div>
        </div>
      <?php endforeach; ?>
    </div>
  </div>
</main>

<?php include 'includes/footer.php'; ?>
