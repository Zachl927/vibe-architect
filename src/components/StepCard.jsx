import { CheckCircle } from 'lucide-react';
import PropTypes from 'prop-types';

const StepCard = ({ number, title, active, completed, icon: Icon, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`flex w-full items-center rounded-lg border p-3 text-left transition-all ${
      active
        ? 'bg-blue-50 border-blue-500 shadow-md'
        : completed
          ? 'bg-green-50 border-green-200 text-green-700'
          : 'bg-white border-gray-200 opacity-60'
    }`}
  >
    <div
      className={`mr-3 flex h-8 w-8 items-center justify-center rounded-full ${
        active ? 'bg-blue-500 text-white' : completed ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-500'
      }`}
    >
      {completed ? <CheckCircle size={16} /> : <span className="text-sm font-bold">{number}</span>}
    </div>
    <div className="flex-1">
      <h3 className={`font-medium ${active ? 'text-blue-700' : 'text-gray-700'}`}>{title}</h3>
    </div>
    <Icon size={20} className={active ? 'text-blue-500' : 'text-gray-400'} />
  </button>
);

StepCard.propTypes = {
  number: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  active: PropTypes.bool.isRequired,
  completed: PropTypes.bool.isRequired,
  icon: PropTypes.elementType.isRequired,
  onClick: PropTypes.func
};

StepCard.defaultProps = {
  onClick: undefined
};

export default StepCard;

