import PropTypes from 'prop-types';
import { ArrowRight, Lightbulb, RefreshCw } from 'lucide-react';

const IdeationPanel = ({
  modelLabel,
  ideas,
  loading,
  apiKey,
  feedbackAnswers,
  onFeedbackChange,
  onGenerateIdeas,
  onIdeaSelect
}) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-xl font-bold text-gray-800">Choose a Vibe</h2>
        <p className="mt-1 text-xs text-gray-400">Powered by {modelLabel}</p>
      </div>
      <button
        type="button"
        onClick={() => onGenerateIdeas(false)}
        disabled={loading || !apiKey}
        className="flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? <RefreshCw className="animate-spin" size={18} /> : <Lightbulb size={18} />}
        Generate Ideas
      </button>
    </div>

    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {ideas.map((idea, idx) => (
        <button
          type="button"
          key={idea.id ?? idx}
          onClick={() => onIdeaSelect(idea)}
          className="flex h-full flex-col rounded-xl border bg-white p-5 text-left shadow-sm transition-all hover:shadow-lg"
        >
          <div className="mb-3">
            <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-semibold uppercase tracking-wide text-blue-800">
              Option {idx + 1}
            </span>
          </div>
          <h3 className="mb-2 text-lg font-bold">{idea.title}</h3>
          <p className="flex-grow text-sm text-gray-600">{idea.description}</p>
          <div className="mt-4 flex items-center justify-between border-t pt-4 text-xs text-gray-500">
            <span>Complexity: {idea.complexity}</span>
            <span className="flex items-center font-medium text-blue-600">
              Select <ArrowRight className="ml-1 transition-transform group-hover:translate-x-1" size={12} />
            </span>
          </div>
        </button>
      ))}
    </div>

    {ideas.length > 0 && (
      <div className="mt-8 rounded-lg border border-dashed border-gray-300 bg-gray-50 p-4 text-center">
        <p className="mb-3 text-gray-600">Not feeling the vibe? Let's refine.</p>
        <details className="mx-auto max-w-lg rounded bg-white p-4 text-left shadow-sm">
          <summary className="cursor-pointer font-medium text-blue-600">Provide Feedback & Regenerate</summary>
          <div className="mt-4 space-y-3">
            <input
              type="text"
              placeholder="What industry? (e.g., Marketing, Coding)"
              className="w-full rounded border p-2"
              value={feedbackAnswers.industry ?? ''}
              onChange={(e) => onFeedbackChange('industry', e.target.value)}
            />
            <input
              type="text"
              placeholder="Target Audience? (e.g., Students, Freelancers)"
              className="w-full rounded border p-2"
              value={feedbackAnswers.audience ?? ''}
              onChange={(e) => onFeedbackChange('audience', e.target.value)}
            />
            <input
              type="text"
              placeholder="Preferred Tech Stack? (Optional)"
              className="w-full rounded border p-2"
              value={feedbackAnswers.stack ?? ''}
              onChange={(e) => onFeedbackChange('stack', e.target.value)}
            />
            <button
              type="button"
              onClick={() => onGenerateIdeas(true)}
              className="mt-2 w-full rounded bg-gray-900 py-2 text-white transition-colors hover:bg-black"
            >
              Regenerate Options
            </button>
          </div>
        </details>
      </div>
    )}
  </div>
);

IdeationPanel.propTypes = {
  modelLabel: PropTypes.string.isRequired,
  ideas: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      title: PropTypes.string,
      description: PropTypes.string,
      complexity: PropTypes.string
    })
  ),
  loading: PropTypes.bool.isRequired,
  apiKey: PropTypes.string.isRequired,
  feedbackAnswers: PropTypes.shape({
    industry: PropTypes.string,
    audience: PropTypes.string,
    stack: PropTypes.string
  }).isRequired,
  onFeedbackChange: PropTypes.func.isRequired,
  onGenerateIdeas: PropTypes.func.isRequired,
  onIdeaSelect: PropTypes.func.isRequired
};

IdeationPanel.defaultProps = {
  ideas: []
};

export default IdeationPanel;

