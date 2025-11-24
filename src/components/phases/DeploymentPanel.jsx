import PropTypes from 'prop-types';
import { FileText, RefreshCw, Rocket, Download } from 'lucide-react';
import MarkdownViewer from '../MarkdownViewer.jsx';

const DeploymentPanel = ({ deploymentGuide, loading, onGenerateGuide, onFinish }) => (
  <div className="mx-auto max-w-3xl space-y-6">
    <div className="mb-4 flex items-center justify-between border-b pb-4">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Deployment Guide</h2>
        <p className="mt-1 text-sm text-gray-500">Generate a custom README.md for your project</p>
      </div>
      {deploymentGuide ? (
        <button
          type="button"
          onClick={onFinish}
          className="flex items-center gap-2 rounded-md bg-blue-600 px-6 py-2 font-medium text-white shadow-sm transition-colors hover:bg-blue-700"
        >
          <Download size={18} />
          Go to Download
        </button>
      ) : (
        <button
          type="button"
          onClick={onGenerateGuide}
          disabled={loading}
          className="flex items-center gap-2 rounded-md bg-indigo-600 px-6 py-2 font-medium text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? <RefreshCw className="animate-spin" size={18} /> : <FileText size={18} />}
          Generate Docs
        </button>
      )}
    </div>

    {loading ? (
      <div className="rounded-xl border border-dashed bg-white p-12 text-center text-gray-500">
        <Rocket className="mx-auto mb-4 opacity-50" size={48} />
        <p>Writing your deployment instructions...</p>
      </div>
    ) : deploymentGuide ? (
      <div className="space-y-6 rounded-xl border bg-white p-6 shadow-sm">
        <MarkdownViewer content={deploymentGuide} />
      </div>
    ) : (
      <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 py-12 text-center text-gray-500">
        <p>Click the button above to generate a custom deployment guide.</p>
      </div>
    )}
  </div>
);

DeploymentPanel.propTypes = {
  deploymentGuide: PropTypes.string.isRequired,
  loading: PropTypes.bool.isRequired,
  onGenerateGuide: PropTypes.func.isRequired,
  onFinish: PropTypes.func.isRequired
};

export default DeploymentPanel;

