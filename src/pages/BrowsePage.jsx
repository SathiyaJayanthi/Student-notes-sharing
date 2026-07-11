import { useEffect, useState } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { Link } from 'react-router-dom';
import { db, firebaseConfigured } from '../firebase/config';
import NoteCard from '../components/NoteCard';

export default function BrowsePage() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    if (!firebaseConfigured || !db) {
      return;
    }

    const loadNotes = async () => {
      const q = query(collection(db, 'notes'), where('status', '==', 'approved'));
      const snapshot = await getDocs(q);
      setNotes(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    };

    loadNotes();
  }, []);

  if (!firebaseConfigured) {
    return (
      <div className="page">
        <h2>Browse Notes</h2>
        <p>Firebase is not configured yet. Add your project credentials to the .env file to load notes.</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Browse Notes</h2>
      <p>Approved notes from the shared catalog.</p>
      <div className="form-grid">
        {notes.map((note) => (
          <Link key={note.id} to={`/notes/${note.id}`}>
            <NoteCard note={note} />
          </Link>
        ))}
      </div>
    </div>
  );
}
