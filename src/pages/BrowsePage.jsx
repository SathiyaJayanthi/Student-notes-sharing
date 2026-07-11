import { useEffect, useState } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { Link } from 'react-router-dom';
import { db } from '../firebase/config';
import NoteCard from '../components/NoteCard';

export default function BrowsePage() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const loadNotes = async () => {
      const q = query(collection(db, 'notes'), where('status', '==', 'approved'));
      const snapshot = await getDocs(q);
      setNotes(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    };

    loadNotes();
  }, []);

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
