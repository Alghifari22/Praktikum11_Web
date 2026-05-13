import { useState } from "react";
import "./App.css";
import ActivityItem from "./components/ActivityItem";

function App() {
  const [activities, setActivities] = useState([
    "Belajar React",
    "Mengerjakan Praktikum",
    "Review Materi"
  ]);

  const [newActivity, setNewActivity] = useState("");

  const addActivity = () => {
    if (newActivity.trim() === "") return;

    setActivities([...activities, newActivity]);
    setNewActivity("");
  };

  const deleteActivity = (index) => {
    const updatedActivities = activities.filter(
      (_, i) => i !== index
    );

    setActivities(updatedActivities);
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Daftar Aktivitas Mahasiswa</h1>

        <div className="input-group">
          <input
            type="text"
            placeholder="Masukkan aktivitas..."
            value={newActivity}
            onChange={(e) => setNewActivity(e.target.value)}
          />

          <button onClick={addActivity}>
            Tambah
          </button>
        </div>

        {activities.length === 0 ? (
          <p className="empty">
            Belum ada aktivitas
          </p>
        ) : (
          <div className="activity-list">
            {activities.map((activity, index) => (
              <ActivityItem
                key={index}
                activity={activity}
                onDelete={() => deleteActivity(index)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;