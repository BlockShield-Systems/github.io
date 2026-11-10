import { workflows } from '../data/workflows';
import { renderWorkflowCard } from '../components/WorkflowCard';
import { renderSectionHeader } from '../components/SectionHeader';

export function renderWorkflowsSection(): string {
  return `
    <section id="workflows" class="py-5">
      <div class="container">
        ${renderSectionHeader({
    eyebrow: 'Agentic Workflows Hub',
    title: 'Multi-Stage AI Workflows · Archived Needle Projects',
    description:
      'These previously published Needle workflows demonstrate structured research, automation, retrieval, reporting and multi-channel delivery. Their original templates are no longer available; the descriptions preserve the scope and capabilities of the work.'
  })}

        <div id="needle-availability" class="workflow-highlight p-4 p-lg-5 mb-4" aria-labelledby="needle-availability-title">
          <h3 id="needle-availability-title" class="h4 text-white fw-bold mb-3">Why these Needle templates are no longer available</h3>
          <p class="text-light">
            Following Needle’s platform and plan changes in early 2026, my workflows were not migrated from my individual user account.
            I was participating as an individual, not a registered company, and chose not to take out a paid membership for my needs.
            These entries therefore remain as historical project descriptions, rather than live templates.
          </p>
          <p class="text-light">
            Needle now presents itself as an agent-native outbound platform for lead research and outreach.
            Its current pricing also includes individuals and smaller teams, so this account history should not be read as a blanket ban on individual users.
            All three former template URLs now lead to Needle’s general Skills Library, not to my original workflows.
          </p>
          <p class="text-light">
            My workflow engineering is platform-independent: I can build with self-hosted n8n and other apps, tools or services,
            combining multiple AI models, RAG pipelines, nodes, decision branches, expressions, values and parameters.
            Depending on the project, I can integrate LangChain, LangGraph, Hugging Face, Docker and API-based components
            to suit the required orchestration, retrieval and deployment approach.
          </p>
          <p class="text-light small mb-0">
            Current platform context, checked 10 November 2026:
            <a href="https://needle.app" class="text-info" target="_blank" rel="noopener noreferrer">Needle’s product direction</a>,
            <a href="https://needle.app/pricing" class="text-info" target="_blank" rel="noopener noreferrer">pricing</a> and
            <a href="https://needle.app/skills" class="text-info" target="_blank" rel="noopener noreferrer">Skills Library</a>.
          </p>
        </div>

        <div class="row g-4">
          ${workflows.map(renderWorkflowCard).join('')}
        </div>

        <div class="mt-5 p-4 rounded-4 workflow-highlight">
          <h3 class="h4 text-white fw-bold mb-3">Why These Workflows Matter</h3>
          <p class="text-light mb-0">
            These systems demonstrate more than isolated prompting. They show end-to-end workflow thinking:
            structured research, content filtering, historical comparison, AI-based synthesis, channel-specific formatting
            and operational delivery in one coherent pipeline.
          </p>
        </div>
      </div>
    </section>
  `;
}
