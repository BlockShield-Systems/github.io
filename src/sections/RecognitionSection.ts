export function renderRecognitionSection(): string {
  return `
    <section id="recognition" class="py-5" aria-labelledby="recognition-title">
      <div class="container">
        <div class="workflow-highlight p-4 p-lg-5">
          <p class="text-uppercase text-info fw-semibold letter-spacing mb-2">Recognition & Demonstrated Skills</p>
          <h2 id="recognition-title" class="h2 text-white fw-bold mb-3">Original work, recognised and open to explore</h2>
          <p class="text-light">
            <strong>1st place · Impressario Creativity Contest.</strong>
            The Midnight Show won the internationally open contest. The organisers’ editors then produced a tribute video
            of the game, premiered on their official Twitch stream. The result is documented in my winner notification.
          </p>

          <div class="row g-4 mb-5">
            <div class="col-12 col-lg-4">
              <figure class="mb-0">
                <blockquote class="blockquote text-light fs-6">
                  <p>“The Midnight Show was one of the most original things anyone has run with Genspark this year.”</p>
                </blockquote>
                <figcaption class="text-light small">
                  Mariana Klober, Genspark Community Manager · email, 5 November 2026
                </figcaption>
              </figure>
            </div>
            <div class="col-12 col-lg-4">
              <figure class="mb-0">
                <blockquote class="blockquote text-light fs-6">
                  <p>“Editors are super motivated, it will be a beauty. Full credit to you, of course — this is a serious contender for the top.”</p>
                </blockquote>
                <figcaption class="text-light small">
                  Impressario team, contest organiser · email, 3 October 2026
                </figcaption>
              </figure>
            </div>
            <div class="col-12 col-lg-4">
              <figure class="mb-0">
                <blockquote class="blockquote text-light fs-6">
                  <p>“[The video] paid tribute to on Sunday — man, was everyone left speechless for a minute!”</p>
                </blockquote>
                <figcaption class="text-light small">
                  Impressario team, on the tribute shown in their official Twitch stream · email, 26 October 2026
                </figcaption>
              </figure>
            </div>
          </div>

          <div id="illustration-contest" class="mb-5" aria-labelledby="illustration-contest-title">
            <h3 id="illustration-contest-title" class="h3 text-white fw-bold mb-3">1st place · Illustration contest with 1,000+ submissions</h3>
            <div class="row g-4 align-items-start">
              <div class="col-12 col-lg-8">
                <figure class="mb-0">
                  <img
                    src="/images/recognition/illustration-contest-winner.webp"
                    class="img-fluid rounded-4 border border-secondary-subtle w-100"
                    alt="Winning contest illustration: a humorous, detail-dense casino scene with mascots, slot machines and a man splashing into a flooded floor."
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              </div>
              <div class="col-12 col-lg-4">
                <p class="text-light">
                  From more than 1,000 entries, my illustration was selected as one of three finalists and then won the public
                  community vote with 116 votes, ahead of 46 and 30, in a post seen around 2,000 times.
                </p>
                <p class="text-light">
                  A humorous, detail-dense scene that integrates the organiser’s brand, mascots and dozens of individual gags
                  into one readable composition.
                </p>
                <figure class="mb-0" style="max-width: 260px;">
                  <img
                    src="/images/recognition/illustration-contest-vote.webp"
                    class="img-fluid rounded-3 border border-secondary-subtle"
                    alt="Anonymised community vote post showing three finalists; the winning entry on the right received 116 votes."
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption class="text-secondary small mt-2">Community vote, anonymised · winning entry: right (116)</figcaption>
                </figure>
              </div>
            </div>
          </div>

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
              <p class="text-light mb-2">A 186-page screenplay, 44 production scenes, reference plates and a full picture-and-sound post-production pipeline.</p>
              <a class="text-info" href="https://www.genspark.ai/second-brain/s/7077d887-d109-4c5d-9cfc-5f5ace19b749/b9055e99-57e5-5fdd-a417-14a546c3f047" target="_blank" rel="noopener noreferrer">Watch the V1 trailer (proof of concept)</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
