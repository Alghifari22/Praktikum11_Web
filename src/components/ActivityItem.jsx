function ActivityItem({ activity, onDelete }) {
  return (
    <div className="activity-item">
      <p>{activity}</p>

      <button
        className="delete-btn"
        onClick={onDelete}
      >
        Hapus
      </button>
    </div>
  );
}

export default ActivityItem;