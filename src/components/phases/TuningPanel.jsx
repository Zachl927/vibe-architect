import PropTypes from 'prop-types';
import { ArrowRight } from 'lucide-react';

const TuningPanel = ({ selectedIdea, surveyAnswers, onSurveyChange, onSubmit }) => (
  <div className="mx-auto max-w-2xl space-y-6">
    <div className="rounded-lg border border-blue-100 bg-blue-50 p-4">
      <h3 className="font-bold text-blue-900">Selected Idea: {selectedIdea?.title}</h3>
      <p className="text-sm text-blue-800">{selectedIdea?.description}</p>
    </div>

    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Fine-tune the vision</h2>
      <label className="block text-sm font-medium text-gray-700">
        What is the ONE core problem this solves?
        <textarea
          className="mt-1 w-full rounded border p-2 outline-none focus:ring-2 focus:ring-blue-500"
          rows={2}
          value={surveyAnswers.coreProblem ?? ''}
          onChange={(e) => onSurveyChange('coreProblem', e.target.value)}
        />
      </label>
      <label className="block text-sm font-medium text-gray-700">
        Who is the primary user?
        <input
          type="text"
          className="mt-1 w-full rounded border p-2 outline-none focus:ring-2 focus:ring-blue-500"
          value={surveyAnswers.userPersona ?? ''}
          onChange={(e) => onSurveyChange('userPersona', e.target.value)}
        />
      </label>
      <label className="block text-sm font-medium text-gray-700">
        Any "Must Have" features?
        <input
          type="text"
          className="mt-1 w-full rounded border p-2 outline-none focus:ring-2 focus:ring-blue-500"
          value={surveyAnswers.mustHaves ?? ''}
          onChange={(e) => onSurveyChange('mustHaves', e.target.value)}
        />
      </label>

      <button
        type="button"
        onClick={onSubmit}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 font-medium text-white transition-colors hover:bg-blue-700"
      >
        Generate Comprehensive Plan <ArrowRight size={18} />
      </button>
    </div>
  </div>
);

TuningPanel.propTypes = {
  selectedIdea: PropTypes.shape({
    title: PropTypes.string,
    description: PropTypes.string
  }),
  surveyAnswers: PropTypes.shape({
    coreProblem: PropTypes.string,
    userPersona: PropTypes.string,
    mustHaves: PropTypes.string
  }).isRequired,
  onSurveyChange: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired
};

TuningPanel.defaultProps = {
  selectedIdea: null
};

export default TuningPanel;

