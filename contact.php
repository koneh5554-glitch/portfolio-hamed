<?php
require_once 'includes/data.php';
$pageTitle = 'Contact | Koné Hamed';
$activePage = 'contact';
include 'includes/header.php';
?>

<main class="page-wrapper">
  <div class="container" style="max-width:1120px;">
    <div style="margin-bottom:2.5rem;">
      <div class="parcours-label" style="margin-bottom:0.5rem;">CONTACT</div>
      <h1 style="font-size:clamp(2.2rem, 5vw, 3rem); font-weight:900; line-height:1.1; margin-bottom:0.6rem;">
        Me contacter
      </h1>
      <p class="text-muted" style="font-size:0.96rem; max-width:620px;">
        Disponible pour un stage de fin de cycle, une opportunité professionnelle ou un projet technique.
      </p>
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

    <!-- Carte Interactive Multi-Vues (2D / 3D / Satellite / Sombre) -->
    <div class="card" style="margin-top:2rem;">
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:1rem; margin-bottom:1rem;">
        <div>
          <h2 style="font-size:1.25rem; font-weight:800;">Localisation Interactive</h2>
          <p class="text-muted" style="font-size:0.85rem;">INP-HB Yamoussoukro, Côte d'Ivoire — Changez de vue ci-contre</p>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:0.5rem;" id="mapModeButtons">
          <button type="button" data-map-mode="2d" class="btn btn-gold" style="padding:0.45rem 0.9rem; font-size:0.8rem;">2D Plan</button>
          <button type="button" data-map-mode="3d" class="btn btn-outline" style="padding:0.45rem 0.9rem; font-size:0.8rem;">3D Perspective</button>
          <button type="button" data-map-mode="satellite" class="btn btn-outline" style="padding:0.45rem 0.9rem; font-size:0.8rem;">Satellite</button>
          <button type="button" data-map-mode="dark" class="btn btn-outline" style="padding:0.45rem 0.9rem; font-size:0.8rem;">Sombre</button>
        </div>
      </div>

      <div id="interactiveMap" style="width:100%; height:400px; border-radius:1rem; overflow:hidden; border:1px solid var(--border-gold); background:#0a0f1c;"></div>
    </div>
  </div>
</main>

<link href="https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css" rel="stylesheet" />
<script src="https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js"></script>
<script>
document.addEventListener('DOMContentLoaded', () => {
  const mapContainer = document.getElementById('interactiveMap');
  if (!mapContainer || typeof maplibregl === 'undefined') return;

  const coords = [-5.2436, 6.8768]; // INP-HB Yamoussoukro

  const styles = {
    osm: {
      version: 8,
      sources: {
        osm: {
          type: 'raster',
          tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
          tileSize: 256,
          attribution: '© OpenStreetMap'
        }
      },
      layers: [{ id: 'osm', type: 'raster', source: 'osm' }]
    },
    satellite: {
      version: 8,
      sources: {
        sat: {
          type: 'raster',
          tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
          tileSize: 256,
          attribution: '© Esri'
        }
      },
      layers: [{ id: 'sat', type: 'raster', source: 'sat' }]
    },
    dark: {
      version: 8,
      sources: {
        dark: {
          type: 'raster',
          tiles: ['https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png'],
          tileSize: 256,
          attribution: '© CARTO'
        }
      },
      layers: [{ id: 'dark', type: 'raster', source: 'dark' }]
    }
  };

  const map = new maplibregl.Map({
    container: 'interactiveMap',
    style: styles.osm,
    center: coords,
    zoom: 15,
    pitch: 0,
    bearing: 0
  });

  map.addControl(new maplibregl.NavigationControl(), 'top-right');

  new maplibregl.Marker({ color: '#f59e0b' })
    .setLngLat(coords)
    .setPopup(new maplibregl.Popup().setHTML('<strong style="color:#0f172a;">Koné Hamed</strong><br><span style="color:#334155;">INP-HB Yamoussoukro</span>'))
    .addTo(map);

  const modeButtons = document.querySelectorAll('[data-map-mode]');
  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      modeButtons.forEach((b) => {
        b.classList.remove('btn-gold');
        b.classList.add('btn-outline');
      });
      btn.classList.remove('btn-outline');
      btn.classList.add('btn-gold');

      const mode = btn.getAttribute('data-map-mode');
      if (mode === '2d') {
        map.setStyle(styles.osm);
        map.easeTo({ pitch: 0, bearing: 0, zoom: 15, duration: 800 });
      } else if (mode === '3d') {
        map.setStyle(styles.osm);
        map.easeTo({ pitch: 60, bearing: -25, zoom: 16, duration: 1000 });
      } else if (mode === 'satellite') {
        map.setStyle(styles.satellite);
        map.easeTo({ pitch: 45, bearing: 0, zoom: 16, duration: 800 });
      } else if (mode === 'dark') {
        map.setStyle(styles.dark);
        map.easeTo({ pitch: 35, bearing: 15, zoom: 15, duration: 800 });
      }
    });
  });
});
</script>

<?php include 'includes/footer.php'; ?>
