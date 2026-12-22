<?php
if (!isset($pageTitle)) { $pageTitle = 'Koné Hamed | Technicien Supérieur EIT'; }
if (!isset($activePage)) { $activePage = 'home'; }
?>
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?php echo htmlspecialchars($pageTitle); ?></title>
  <meta name="description" content="Portfolio de Koné Hamed, Technicien Supérieur en Électronique, Informatique et Télécommunications (INP-HB).">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/style.css?v=2">
</head>
<body>
  <header class="navbar">
    <div class="container navbar-inner">
      <a href="index.php" class="brand">
        <span class="brand-logo">KH</span>
        <span>KONÉ HAMED</span>
      </a>

      <nav class="nav-links" id="navLinks">
        <a href="index.php" data-i18n="nav_home" class="nav-link <?php echo $activePage === 'home' ? 'active' : ''; ?>">Accueil</a>
        <a href="projets.php" data-i18n="nav_projects" class="nav-link <?php echo $activePage === 'projects' ? 'active' : ''; ?>">Projets</a>
        <a href="stages.php" data-i18n="nav_stages" class="nav-link <?php echo $activePage === 'experience' ? 'active' : ''; ?>">Stages</a>
        <a href="apropos.php" data-i18n="nav_about" class="nav-link <?php echo $activePage === 'about' ? 'active' : ''; ?>">Parcours</a>
        <a href="contact.php" data-i18n="nav_contact" class="nav-link <?php echo $activePage === 'contact' ? 'active' : ''; ?>">Contact</a>
      </nav>

      <div class="nav-actions">
        <button type="button" id="langToggle" class="nav-chip-gold" title="Langue">FR</button>
        <button type="button" id="themeToggle" class="nav-chip-gold" aria-label="Changer le thème" title="Thème clair / sombre">🌙</button>
        <a href="docs/CV_KONE_HAMED_EIT.pdf" download class="btn btn-gold" style="padding: 0.42rem 0.95rem; font-size: 0.78rem;">
          CV
        </a>
        <button class="mobile-toggle" id="mobileToggle" aria-label="Menu">☰</button>
      </div>
    </div>
  </header>
