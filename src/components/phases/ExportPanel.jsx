import PropTypes from 'prop-types';
import { Code, Download, FileText, RefreshCw } from 'lucide-react';

const ExportPanel = ({ finalCode, finalReadme, onDownloadCode, onDownloadReadme, onReset }) => (
  <div className="mx-auto max-w-2xl space-y-8 py-12 text-center">
    <div className="mb-4 inline-block rounded-full bg-blue-100 p-4 text-blue-600">
      <Download size={48} />
    </div>
    <h2 className="text-3xl font-bold text-gray-800">Your App is Ready!</h2>
    <p className="text-lg text-gray-600">Download your artifacts below to start building locally.</p>

    <div className="mx-auto grid max-w-lg grid-cols-1 gap-4 md:grid-cols-2">
      <button
        type="button"
        disabled={!finalCode}
        onClick={onDownloadCode}
        className="group flex flex-col items-center justify-center rounded-xl border-2 border-gray-200 bg-white p-6 transition-all hover:border-blue-500 hover:bg-blue-50 disabled:opacity-50"
      >
        <Code className="mb-3 text-gray-400 transition-colors group-hover:text-blue-500" size={32} />
        <span className="font-bold text-gray-700 group-hover:text-blue-700">Download Code</span>
        <span className="mt-1 text-xs text-gray-400">.jsx / .js file</span>
      </button>

      <button
        type="button"
        disabled={!finalReadme}
        onClick={onDownloadReadme}
        className="group flex flex-col items-center justify-center rounded-xl border-2 border-gray-200 bg-white p-6 transition-all hover:border-indigo-500 hover:bg-indigo-50 disabled:opacity-50"
      >
        <FileText className="mb-3 text-gray-400 transition-colors group-hover:text-indigo-500" size={32} />
        <span className="font-bold text-gray-700 group-hover:text-indigo-700">Download README</span>
        <span className="mt-1 text-xs text-gray-400">Instructions</span>
      </button>
    </div>

    <div className="mt-12 border-t pt-12">
      <button
        type="button"
        onClick={onReset}
        className="mx-auto flex items-center gap-2 text-gray-500 transition-colors hover:text-gray-800"
      >
        <RefreshCw size={16} />
        Start a New Project
      </button>
    </div>
  </div>
);

ExportPanel.propTypes = {
  finalCode: PropTypes.string.isRequired,
  finalReadme: PropTypes.string.isRequired,
  onDownloadCode: PropTypes.func.isRequired,
  onDownloadReadme: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired
};

export default ExportPanel;

