export default function ConfirmDialog({
  open,
  title = "Xác nhận xoá",
  message,
  deleting = false,
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div className="modal-bg" role="dialog" aria-modal="true">
      <div className="modal" data-testid="confirm-dialog">
        <h2 className="modal-title">{title}</h2>
        <p className="modal-message">{message}</p>
        <div className="modal-actions">
          <button
            type="button"
            className="btn-secondary"
            data-testid="confirm-no"
            disabled={deleting}
            onClick={onCancel}
          >
            Huỷ
          </button>
          <button
            type="button"
            className="btn-primary"
            data-testid="confirm-yes"
            disabled={deleting}
            onClick={onConfirm}
          >
            {deleting ? "Đang xoá..." : "Đồng ý"}
          </button>
        </div>
      </div>
    </div>
  );
}
