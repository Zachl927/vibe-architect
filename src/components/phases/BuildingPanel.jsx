import PropTypes from 'prop-types';
import { Bug, Code, RefreshCw } from 'lucide-react';
import MarkdownViewer from '../MarkdownViewer.jsx';

const BuildingPanel = ({ modelLabel, generatedCode, loading, onDebug }) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-xl font-bold">Construction Zone</h2>
        <p className="mt-1 text-xs text-gray-400">Powered by {modelLabel}</p>
      </div>
      <button
        type="button"
        onClick={onDebug}
        disabled={loading}
        className="flex items-center gap-2 rounded-md bg-orange-500 px-4 py-2 font-medium text-white shadow-sm transition-colors hover:bg-orange-600 disabled:opacity-50"
      >
        {loading ? <RefreshCw className="animate-spin" size={18} /> : <Bug size={18} />}
        Run Debugging
      </button>
    </div>

    {loading ? (
      <div className="p-12 text-center text-gray-500">
        <Code className="mx-auto mb-4 opacity-50" size={48} />
        <p>Writing code... (This uses the smart model, give it a moment)</p>
      </div>
    ) : (
      <MarkdownViewer content={generatedCode} />
    )}
  </div>
);

BuildingPanel.propTypes = {
  modelLabel: PropTypes.string.isRequired,
  generatedCode: PropTypes.string.isRequired,
  loading: PropTypes.bool.isRequired,
  onDebug: PropTypes.func.isRequired
};

export default BuildingPanel;

