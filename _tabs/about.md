---
title: About
layout: folio
order: 4
---

<section class="folio-interior">
  <header class="interior-heading">
    <h1>About me<span>.</span></h1>
    <p>I’m Kevin “Tyler” Cox, a senior software engineer in Charleston, South Carolina.</p>
  </header>
  <div class="about-columns">
    <div class="folio-prose">
      <h2>Experience</h2>
      <p>I’ve spent more than 11 years building software for logistics operations. My work spans Angular and TypeScript applications, Java and .NET services, and the pipelines that deploy and monitor them.</p>
      <p>I like giving people a clear view of what a system is doing. Sometimes that means tracing a request across services. Sometimes it means giving an operator a reliable way to recover a game server.</p>
      <h2>Independent work</h2>
      <p>In <a href="{{ '/posts/cityrpg-overview/' | relative_url }}">CityRPG</a>, I build the multiplayer systems that keep players, ships, and a procedural world in sync. In <a href="{{ '/posts/reverse-engineered-game-server-modding-framework/' | relative_url }}">BMF</a>, I develop the plugin runtime and operator tools for a dedicated game server.</p>
    </div>
    <aside class="about-aside">
      <h2>Get in touch</h2>
      <p>I’m open to remote U.S. senior engineering roles in full-stack development, frontend platforms, developer infrastructure, and observability.</p>
      <div class="interior-links">
        <a href="{{ '/resume/software-engineer.pdf' | relative_url }}">Résumé (PDF)</a>
        <a href="mailto:{{ site.data.resume.email }}">Email</a>
        {% for profile in site.data.resume.socialMedia %}<a href="{{ profile.link }}">{{ profile.socialMedia }}</a>{% endfor %}
      </div>
    </aside>
  </div>
  <section class="skill-index" aria-labelledby="skills-title">
    <h2 id="skills-title">Tools I work with</h2>
    <dl>
      {% for group in site.data.resume.skills %}
        <div><dt>{{ group.title | escape }}</dt><dd>{{ group.skills | join: ' · ' | escape }}</dd></div>
      {% endfor %}
    </dl>
  </section>
</section>
