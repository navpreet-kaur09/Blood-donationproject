export default function Modal({ title, onConfirm, onClose }) {
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 999, background: 'rgba(0,0,0,.5)', display: 'grid', placeItems: 'center' }}>
      <div className="dashboard-card" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <h3>{title}</h3>
        <div className="table-actions">
          <button className="action-btn delete" onClick={onConfirm}>Delete</button>
          <button className="action-btn edit" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
