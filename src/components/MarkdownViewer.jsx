import PropTypes from 'prop-types';

const MarkdownViewer = ({ content }) => (
  <div className="prose prose-sm max-w-none whitespace-pre-wrap rounded-md border border-gray-200 bg-gray-50 p-4 font-mono text-sm text-gray-800">
    {content || 'Nothing to display yet.'}
  </div>
);

MarkdownViewer.propTypes = {
  content: PropTypes.string
};

MarkdownViewer.defaultProps = {
  content: ''
};

export default MarkdownViewer;

