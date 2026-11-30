---
title: Projects
layout: folio
---

<section class="folio-interior">
  <header class="interior-heading">
    <h1>Projects<span>.</span></h1>
    <p>Selected work in game systems, full-stack applications, and developer tools.</p>
  </header>
  <section class="work-collection" aria-labelledby="current-projects">
    <h2 id="current-projects">Current work</h2>
    <div class="interior-card-grid">
      {% for project in site.data.projects.active %}{% include work-card.html project=project %}{% endfor %}
    </div>
  </section>
  <section class="work-collection" aria-labelledby="earlier-projects">
    <h2 id="earlier-projects">Earlier work</h2>
    <div class="interior-card-grid">
      {% for project in site.data.projects.completed %}{% include work-card.html project=project %}{% endfor %}
    </div>
  </section>
</section>
