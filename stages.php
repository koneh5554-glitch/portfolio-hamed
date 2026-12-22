<?php
require_once 'includes/data.php';
$pageTitle = 'Stages & formation | Koné Hamed';
$activePage = 'experience';
include 'includes/header.php';
?>

<main class="page-wrapper">
  <div class="container">
    <!-- En-tête -->
    <div style="margin-bottom:2rem;">
      <h1 style="font-size:clamp(2.2rem, 5vw, 3rem); font-weight:900; line-height:1.1; margin-bottom:0.5rem;">
        Stages &amp; formation
      </h1>
      <p class="text-muted" style="font-size:0.95rem;">
        Mon expérience pratique et mes bases techniques sur le terrain.
      </p>
    </div>

    <!-- Barre de statistiques -->
    <div class="stages-stats">
      <div class="stages-stat-item">
        <span class="stages-stat-num">2</span>
        <span class="text-muted" style="font-size:0.86rem;">stages en entreprise</span>
      </div>
      <div class="stages-stat-item">
        <span class="stages-stat-num">3</span>
        <span class="text-muted" style="font-size:0.86rem;">formations (électromécanique, anglais, service civique)</span>
      </div>
      <div class="stages-stat-item">
        <span class="stages-stat-num">3</span>
        <span class="text-muted" style="font-size:0.86rem;">domaines : mécanique, électronique, informatique</span>
      </div>
    </div>

    <!-- Layout 2 colonnes -->
    <div class="stages-layout">
      <!-- Timeline -->
      <div class="stages-timeline">
        <?php foreach ($experiences as $index => $exp):
          $isFormation = (stripos($exp['badge'], 'Apprentissage') !== false || stripos($exp['badge'], 'Formation') !== false);
          $typeLabel = $isFormation ? 'FORMATION' : 'STAGE';
        ?>
          <div class="stage-entry">
            <div class="stage-date-col">
              <span class="stage-period"><?php echo htmlspecialchars($exp['period']); ?></span>
              <span class="stage-type"><?php echo $typeLabel; ?></span>
            </div>

            <div class="stage-body-col">
              <span class="stage-dot"></span>
              <h2 style="font-size:1.3rem; font-weight:800; margin-bottom:0.2rem;">
                <?php echo htmlspecialchars($exp['role']); ?>
              </h2>
              <div class="text-gold" style="font-size:0.86rem; font-weight:700; margin-bottom:0.7rem;">
                <?php echo htmlspecialchars($exp['company']); ?> • <?php echo htmlspecialchars($exp['location']); ?>
              </div>
              <p class="text-muted" style="font-size:0.9rem;">
                <?php echo htmlspecialchars($exp['description']); ?>
              </p>

              <ul class="stage-tasks">
                <?php foreach ($exp['tasks'] as $task): ?>
                  <li><?php echo htmlspecialchars($task); ?></li>
                <?php endforeach; ?>
              </ul>

              <div style="display:flex; flex-wrap:wrap; gap:0.4rem;">
                <?php foreach ($exp['technologies'] as $t): ?>
                  <span class="pill"><?php echo htmlspecialchars($t); ?></span>
                <?php endforeach; ?>
              </div>
            </div>
          </div>
        <?php endforeach; ?>
      </div>

      <!-- Sidebar Profil & Compétences -->
      <aside class="card stages-sidebar">
        <div style="display:flex; align-items:center; gap:0.85rem; margin-bottom:1.25rem;">
          <img src="assets/img/avatar.png" alt="Koné Hamed" style="width:46px; height:46px; border-radius:50%; object-fit:cover; object-position:top; border:1.5px solid var(--gold-500);">
          <div>
            <div style="font-weight:800; font-size:0.95rem;">Koné Hamed</div>
            <div class="text-muted" style="font-size:0.76rem; line-height:1.35;">Élève Technicien Supérieur, INP-HB (ESI)</div>
          </div>
        </div>

        <div class="text-gold" style="font-size:0.82rem; font-weight:700; margin-bottom:0.85rem;">Compétences</div>

        <div style="display:flex; flex-direction:column; gap:0.85rem; margin-bottom:1.5rem;">
          <div>
            <div style="font-weight:700; font-size:0.86rem;">Électronique</div>
            <div class="text-muted" style="font-size:0.78rem;">Systèmes embarqués, IoT, SSI</div>
          </div>
          <div>
            <div style="font-weight:700; font-size:0.86rem;">Informatique</div>
            <div class="text-muted" style="font-size:0.78rem;">Développement web &amp; logiciel</div>
          </div>
          <div>
            <div style="font-weight:700; font-size:0.86rem;">Mécanique</div>
            <div class="text-muted" style="font-size:0.78rem;">Électromécanique &amp; diagnostic</div>
          </div>
        </div>

        <a href="contact.php" class="btn btn-gold" style="width:100%;">Me contacter</a>
      </aside>
    </div>
  </div>
</main>

<?php include 'includes/footer.php'; ?>
