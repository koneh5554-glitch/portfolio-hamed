<?php
require_once 'includes/data.php';
$pageTitle = 'Contact | Koné Hamed';
$activePage = 'contact';
include 'includes/header.php';
?>

<main class="page-wrapper">
  <div class="container" style="max-width:1040px;">
    <div style="text-align:center; margin-bottom:3rem;">
      <span class="badge" style="margin-bottom:0.75rem;">Échange & Opportunités</span>
      <h1 style="font-size:2.5rem; font-weight:900; margin-bottom:0.75rem;">Me Contacter</h1>
      <p class="text-muted">Disponible pour un stage de fin de cycle, une opportunité ou un projet technique.</p>
    </div>

    <div class="grid-2" style="align-items:start;">
      <!-- Coordonnées -->
      <div class="card" style="display:flex; flex-direction:column; gap:1rem;">
        <h2 style="font-size:1.25rem; font-weight:800; margin-bottom:0.25rem;">Coordonnées directes</h2>

        <div style="background:var(--bg-input); border:1px solid var(--border-gold); border-radius:0.85rem; padding:0.9rem; display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
          <div>
            <div class="text-muted" style="font-size:0.75rem;">Email</div>
            <a href="mailto:<?php echo $profile['email']; ?>" style="font-weight:700; font-size:0.9rem;"><?php echo $profile['email']; ?></a>
          </div>
          <button type="button" id="copyEmailBtn" data-email="<?php echo $profile['email']; ?>" class="btn btn-outline" style="padding:0.4rem 0.75rem; font-size:0.75rem;">
            Copier
          </button>
        </div>

        <div style="background:var(--bg-input); border:1px solid var(--border-gold); border-radius:0.85rem; padding:0.9rem;">
          <div class="text-muted" style="font-size:0.75rem;">Téléphone</div>
          <a href="tel:<?php echo str_replace(' ', '', $profile['phone']); ?>" style="font-weight:700; font-size:0.9rem;"><?php echo $profile['phone']; ?></a>
        </div>

        <div style="background:var(--bg-input); border:1px solid var(--border-gold); border-radius:0.85rem; padding:0.9rem;">
          <div class="text-muted" style="font-size:0.75rem;">WhatsApp</div>
          <a href="https://wa.me/<?php echo $profile['whatsapp']; ?>" target="_blank" class="text-gold" style="font-weight:700; font-size:0.9rem;">Discuter sur WhatsApp →</a>
        </div>

        <div style="background:var(--bg-input); border:1px solid var(--border-gold); border-radius:0.85rem; padding:0.9rem;">
          <div class="text-muted" style="font-size:0.75rem;">Localisation</div>
          <div style="font-weight:700; font-size:0.9rem;"><?php echo $profile['location']; ?></div>
        </div>
      </div>

      <!-- Formulaire PHP -->
      <div class="card">
        <h2 style="font-size:1.25rem; font-weight:800; margin-bottom:1rem;">Envoyer un message</h2>

        <div id="formAlert" style="display:none; padding:0.85rem; border-radius:0.75rem; font-size:0.85rem; margin-bottom:1rem;"></div>

        <form id="contactForm" action="contact_process.php" method="POST">
          <div class="form-group">
            <label class="form-label" for="name">Nom complet *</label>
            <input type="text" id="name" name="name" class="form-control" required placeholder="Votre nom">
          </div>
          <div class="form-group">
            <label class="form-label" for="email">Adresse email *</label>
            <input type="email" id="email" name="email" class="form-control" required placeholder="votre@email.com">
          </div>
          <div class="form-group">
            <label class="form-label" for="subject">Objet *</label>
            <input type="text" id="subject" name="subject" class="form-control" required placeholder="Proposition de stage / Projet...">
          </div>
          <div class="form-group">
            <label class="form-label" for="message">Message *</label>
            <textarea id="message" name="message" rows="4" class="form-control" required placeholder="Votre message..."></textarea>
          </div>
          <button type="submit" class="btn btn-gold" style="width:100%;">Envoyer le message</button>
        </form>
      </div>
    </div>
  </div>
</main>

<?php include 'includes/footer.php'; ?>
