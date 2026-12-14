import { workflows } from '../data/workflows';
import { renderWorkflowCard } from '../components/WorkflowCard';
import { renderSectionHeader } from '../components/SectionHeader';

export function renderWorkflowsSection(): string {
  return `
    <section id="workflows" class="py-5">
      <div class="container">
        ${renderSectionHeader({
    eyebrow: 'Workflow Archive',
    title: 'Multi-Stage AI Workflows · Case Studies',
    description:
      'Previously published workflows for structured research, automation, retrieval, reporting and multi-channel delivery — documented with problem, solution and result.'
  })}

        <div id="needle-availability" class="workflow-highlight p-4 p-lg-5 mb-4" aria-labelledby="needle-availability-title">
          <h3 id="needle-availability-title" class="h4 text-white fw-bold mb-3">Archived case studies</h3>
          <p class="text-light">
            These workflows were built and published on Needle. After Needle’s platform and plan changes in early 2026,
            the templates were not migrated from my individual account, so they are documented here as case studies rather than live templates.
          </p>
          <p class="text-light mb-0">
            The engineering behind them is platform-independent: today I build the same multi-stage logic with self-hosted n8n,
            multiple AI models, RAG pipelines, branching and API-based components, adding LangChain, LangGraph, Hugging Face or Docker where a project needs them.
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
