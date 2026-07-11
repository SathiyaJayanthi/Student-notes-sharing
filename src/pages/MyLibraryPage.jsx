import { useEffect, useState } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db, firebaseConfigured } from '../firebase/config';
import { useAuth } from '../context/AuthContext';
import NoteCard from '../components/NoteCard';

export default function MyLibraryPage() {
  const { currentUser } = useAuth();
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    if (!firebaseConfigured || !db || !currentUser) return;

    const loadNotes = async () => {
      const q = query(collection(db, 'notes'), where('uploadedBy', '==', currentUser.uid));
      const snapshot = await getDocs(q);
      setNotes(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    };

    loadNotes();
  }, [currentUser]);

  if (!firebaseConfigured) {
    return (
      <div className="page">
        <h2>My Library</h2>
        <p>Firebase is not configured yet. Add your project credentials to the .env file to view your library.</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>My Library</h2>
      <div className="form-grid">
        {notes.map((note) => (
          <NoteCard key={note.id} note={note} />
        ))}
      </div>
    </div>
  );
}
