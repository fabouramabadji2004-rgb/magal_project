import React, { useEffect, useState } from "react";
import axios from "axios";

function Notifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/notifications")
      .then(res => setNotifications(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container mt-4">
      <h2>Notifications</h2>
      <ul className="list-group">
        {notifications.map(n => (
          <li key={n.id} className="list-group-item">{n.message}</li>
        ))}
      </ul>
    </div>
  );
}
export default Notifications;
