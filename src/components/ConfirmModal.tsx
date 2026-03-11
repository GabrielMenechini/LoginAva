interface ConfirmModalProps {
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({ title, message, onConfirm, onCancel }: ConfirmModalProps) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3 className="modal-title">{title}</h3>
        <p className="modal-text">{message}</p>
        <div className="modal-actions">
          <button className="btn btn-outline" onClick={onCancel} data-testid="cancel-delete-button">
            Cancelar
          </button>
          <button className="btn btn-danger" onClick={onConfirm} data-testid="confirm-delete-button">
            Excluir
          </button>
        </div>
      </div>
    </div>
  );
}

