import PropTypes from 'prop-types';
import { Cpu, Code, RefreshCw } from 'lucide-react';
import MarkdownViewer from '../MarkdownViewer.jsx';

const PlanningPanel = ({ modelLabel, projectPlan, loading, onBuild }) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-xl font-bold">The Master Plan</h2>
        <p className="mt-1 text-xs text-gray-400">Powered by {modelLabel}</p>
      </div>
      <button
        type="button"
        onClick={onBuild}
        disabled={loading}
        className="flex items-center gap-2 rounded-md bg-green-600 px-6 py-2 font-medium text-white shadow-sm transition-colors hover:bg-green-700 disabled:opacity-50"
      >
        {loading ? <RefreshCw className="animate-spin" size={18} /> : <Code size={18} />}
        Start Building
      </button>
    </div>

    {loading ? (
      <div className="p-12 text-center text-gray-500">
        <Cpu className="mx-auto mb-4 opacity-50" size={48} />
        <p>Consulting the Senior Architect...</p>
      </div>
    ) : (
      <MarkdownViewer content={projectPlan} />
    )}
  </div>
);

PlanningPanel.propTypes = {
  modelLabel: PropTypes.string.isRequired,
  projectPlan: PropTypes.string.isRequired,
  loading: PropTypes.bool.isRequired,
  onBuild: PropTypes.func.isRequired
};

export default PlanningPanel;

