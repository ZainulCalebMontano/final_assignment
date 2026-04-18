import { useTheme } from '../contexts/ThemeContext';
import './Modal.css';

interface ModalProps {
  isOpen: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

export function Modal({ isOpen, title, onClose, children }: ModalProps) {
  const { isDark } = useTheme();

  if (!isOpen) return null;

  return (
    <div className={`modal-overlay ${isDark ? 'dark' : ''}`}>
      <div className={`modal-content ${isDark ? 'dark' : ''}`}>
        <div className="modal-header">
          <h2>{title}</h2>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="modal-body">{children}</div>
        <div className="modal-footer">
          <button className="modal-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
