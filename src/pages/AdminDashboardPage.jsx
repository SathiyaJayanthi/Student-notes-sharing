import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db, firebaseConfigured } from '../firebase/config';

export default function AdminDashboardPage() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    if (!firebaseConfigured || !db) {
      return;
    }

    const loadNotes = async () => {
      const snapshot = await getDocs(collection(db, 'notes'));
      setNotes(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    };

    loadNotes();
  }, []);

  if (!firebaseConfigured) {
    return (
      <div className="page">
        <h2>Admin Dashboard</h2>
        <p>Firebase is not configured yet. Add your project credentials to the .env file to view the admin dashboard.</p>
      </div>
    );
  }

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
