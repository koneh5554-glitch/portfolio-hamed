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
  <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
  <header class="navbar">
    <div class="container navbar-inner">
      <a href="index.php" class="brand">
        <span class="brand-logo">KH</span>
        <span>Koné Hamed</span>
      </a>

      <button class="mobile-toggle" id="mobileToggle" aria-label="Menu">☰</button>

      <nav class="nav-links" id="navLinks">
        <a href="index.php" class="nav-link <?php echo $activePage === 'home' ? 'active' : ''; ?>">Accueil</a>
        <a href="apropos.php" class="nav-link <?php echo $activePage === 'about' ? 'active' : ''; ?>">À propos</a>
        <a href="projets.php" class="nav-link <?php echo $activePage === 'projects' ? 'active' : ''; ?>">Projets</a>
        <a href="stages.php" class="nav-link <?php echo $activePage === 'experience' ? 'active' : ''; ?>">Stages</a>
        <a href="contact.php" class="nav-link <?php echo $activePage === 'contact' ? 'active' : ''; ?>">Contact</a>
        <a href="docs/CV_KONE_HAMED_EIT.pdf" download class="btn btn-gold" style="padding: 0.5rem 1rem; font-size: 0.8rem;">
          Mon CV (PDF)
        </a>
      </nav>
    </div>
  </header>
