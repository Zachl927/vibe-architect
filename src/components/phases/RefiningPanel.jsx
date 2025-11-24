import PropTypes from 'prop-types';
import { Rocket, Wrench } from 'lucide-react';
import MarkdownViewer from '../MarkdownViewer.jsx';

const RefiningPanel = ({ refinedCode, loading, onGenerateDeployment }) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-xl font-bold">Refined Codebase</h2>
        <p className="mt-1 text-xs text-gray-400">Updates applied based on Bug Report</p>
      </div>
      <button
        type="button"
        onClick={onGenerateDeployment}
        className="flex items-center gap-2 rounded-md bg-green-600 px-6 py-2 font-medium text-white shadow-sm transition-colors hover:bg-green-700"
      >
        <Rocket size={18} />
        Proceed to Deployment
      </button>
    </div>

    {loading ? (
      <div className="p-12 text-center text-gray-500">
        <Wrench className="mx-auto mb-4 opacity-50" size={48} />
        <p>Applying fixes and rewriting code...</p>
      </div>
    ) : (
      <MarkdownViewer content={refinedCode} />
    )}
  </div>
);

RefiningPanel.propTypes = {
  refinedCode: PropTypes.string.isRequired,
  loading: PropTypes.bool.isRequired,
  onGenerateDeployment: PropTypes.func.isRequired
};

export default RefiningPanel;

