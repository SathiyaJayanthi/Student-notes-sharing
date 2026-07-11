import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db, firebaseConfigured } from '../firebase/config';

export default function NoteDetailPage() {
  const { noteId } = useParams();
  const [note, setNote] = useState(null);

  useEffect(() => {
    if (!firebaseConfigured || !db) {
      return;
    }

    const loadNote = async () => {
      const noteRef = doc(db, 'notes', noteId);
      const noteSnap = await getDoc(noteRef);
      if (noteSnap.exists()) {
        setNote({ id: noteSnap.id, ...noteSnap.data() });
      }
    };

    loadNote();
  }, [noteId]);

  if (!firebaseConfigured) {
    return (
      <div className="page">
        <h2>Note Details</h2>
        <p>Firebase is not configured yet. Add your project credentials to the .env file to view notes.</p>
      </div>
    );
  }

  if (!note) {
    return <div className="page">Loading note...</div>;
  }

  return (
    <div className="page">
      <h2>{note.title}</h2>
      <p>{note.description}</p>
      <p><strong>Department:</strong> {note.department}</p>
      <p><strong>Semester:</strong> {note.semester}</p>
      <p><strong>Subject:</strong> {note.subject}</p>
      <p><strong>File:</strong> <a href={note.fileUrl} target="_blank" rel="noreferrer">Open note</a></p>
      <p><strong>Status:</strong> {note.status}</p>
    </div>
  );
}
