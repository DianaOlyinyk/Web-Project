import Calendar from './Calendar';

function Popup({ isOpen, onClose, children }) {
    if (!isOpen) return null;

    return (
        <div className="popup">
            <div className="popup-content">
                <button className="popup-close" onClick={onClose}>
                    &times;
                </button>
                {children}
            </div>
        </div>
    );
}

export default Popup;