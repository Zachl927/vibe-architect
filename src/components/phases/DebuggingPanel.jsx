import PropTypes from 'prop-types';
import { Bug, Wrench } from 'lucide-react';
import MarkdownViewer from '../MarkdownViewer.jsx';

const DebuggingPanel = ({ modelLabel, debugReport, loading, onApplyFixes }) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-xl font-bold">Debug Report</h2>
        <p className="mt-1 text-xs text-gray-400">Powered by {modelLabel}</p>
      </div>
      <button
        type="button"
        onClick={onApplyFixes}
        className="flex items-center gap-2 rounded-md bg-purple-600 px-6 py-2 font-medium text-white shadow-sm transition-colors hover:bg-purple-700"
      >
        <Wrench size={18} />
        Apply Fixes
      </button>
    </div>

    {loading ? (
      <div className="p-12 text-center text-gray-500">
        <Bug className="mx-auto mb-4 opacity-50" size={48} />
        <p>Analyzing code for vulnerabilities and logic errors...</p>
      </div>
    ) : (
      <MarkdownViewer content={debugReport} />
    )}
  </div>
);

DebuggingPanel.propTypes = {
  modelLabel: PropTypes.string.isRequired,
  debugReport: PropTypes.string.isRequired,
  loading: PropTypes.bool.isRequired,
  onApplyFixes: PropTypes.func.isRequired
};

export default DebuggingPanel;

