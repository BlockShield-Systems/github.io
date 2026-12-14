export function renderRecognitionSection(): string {
  return `
    <section id="recognition" class="py-5" aria-labelledby="recognition-title">
      <div class="container">
        <div class="workflow-highlight p-4 p-lg-5">
          <p class="text-uppercase text-info fw-semibold letter-spacing mb-2">Recognition & Demonstrated Skills</p>
          <h2 id="recognition-title" class="h2 text-white fw-bold mb-3">Original work, recognised and open to explore</h2>
          <p class="text-light">
            <strong>1st place · Impressario Creativity Contest.</strong>
            The Midnight Show won the internationally open contest, with a €500 wager-free bonus
            awarded by the organisers. The result is documented in my winner notification.
          </p>
          <figure class="mb-4">
            <blockquote class="blockquote text-light">
              <p>“The Midnight Show was one of the most original things anyone has run with Genspark this year.”</p>
            </blockquote>
            <figcaption class="text-light small">
              Mariana Klober, Genspark Community Manager · email, 5 November 2026
            </figcaption>
          </figure>
          <div class="mb-5" aria-labelledby="ambassador-title">
            <h3 id="ambassador-title" class="h3 text-white fw-bold mb-3">Genspark Genius Ambassador · since May 2026</h3>
            <p class="text-light">
              One of 20 ambassadors selected worldwide from a field of more than 272 applicants, and the only member from Switzerland.
              I was invited to join rather than applying myself, after identifying opportunities to improve AI tools and producing
              extensive technical documentation covering gaps in Genspark’s official documentation and tutorials.
            </p>
            <div class="row g-4">
              <div class="col-12 col-lg-4">
                <h4 class="h5 text-white">Test, document & improve</h4>
                <p class="text-light mb-0">Hands-on evaluation, test logs and documentation for new AI models, tools, skills, environments, standalone apps, APIs, workflows, Second Brain and Claw. I send feedback, reproducible error reports and proposed solutions directly to Genspark developers.</p>
              </div>
              <div class="col-12 col-lg-4">
                <h4 class="h5 text-white">Teach, present & create</h4>
                <p class="text-light mb-0">I develop presentations, plan and create workshops, and publish distinctive, consistently branded community content. My material considers beginners, power users and experts, combining accessible explanations with technical depth and practical value.</p>
              </div>
              <div class="col-12 col-lg-4">
                <h4 class="h5 text-white">Support a global community</h4>
                <p class="text-light mb-0">I moderate my own channels for the worldwide community and share original experiments and production workflows. My posts regularly receive enthusiastic community feedback; ongoing testing and direct developer exchange keep my practical knowledge current.</p>
              </div>
            </div>
          </div>
          <div class="row g-4">
            <div class="col-12 col-lg-4">
              <h3 class="h5 text-white">Game engineering & original assets</h3>
              <p class="text-light mb-2">Eleven connected sections, authored gameplay, pixel animation, 95 audio assets and a ranked-run backend.</p>
              <a class="text-info" href="https://github.com/BlockShield-Systems/impressario-midnight-show" target="_blank" rel="noopener noreferrer">Explore the game implementation</a>
            </div>
            <div class="col-12 col-lg-4">
              <h3 class="h5 text-white">Full-stack delivery</h3>
              <p class="text-light mb-2">A deployed dashboard connecting typed UI development, external APIs, database persistence and caching.</p>
              <a class="text-info" href="/projects/#swiss-market-dashboard">Explore the dashboard</a>
            </div>
            <div class="col-12 col-lg-4">
              <h3 class="h5 text-white">AI film production & continuity</h3>
              <p class="text-light mb-2">A 44-scene production structure, reference management, visual direction and iterative picture and audio work.</p>
              <a class="text-info" href="https://www.genspark.ai/media/examples/d0493b2e-0195-49bc-aab1-e3b084795d87?name=Y.D.%20Film%3A%20Prompt-%20und%20Produktionsplan%20anfordern" target="_blank" rel="noopener noreferrer">See how the film is being built</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
