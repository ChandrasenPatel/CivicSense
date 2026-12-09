import { Check, X } from 'lucide-react';

function Toast({ message, onClose }) {
    if (!message) return null;

    return (
        <div className="toast">
            <span>
                <Check size={16} />
            </span>

            {message}

            <button
                onClick={onClose}
                aria-label="Dismiss"
            >
                <X size={15} />
            </button>
        </div>
    );
}

export default Toast;
