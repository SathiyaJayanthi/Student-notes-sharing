import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';

export default function AdminDashboardPage() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const loadNotes = async () => {
      const snapshot = await getDocs(collection(db, 'notes'));
      setNotes(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    };

    loadNotes();
  }, []);

  return (
    <div className="page">
      <h2>Admin Dashboard</h2>
      <div className="form-grid">
        {notes.map((note) => (
          <div className="card" key={note.id}>
            <h3>{note.title}</h3>
            <p>Status: {note.status}</p>
            <p>Uploaded by: {note.uploadedBy}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
