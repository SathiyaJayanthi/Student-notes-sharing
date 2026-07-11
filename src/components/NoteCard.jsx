export default function NoteCard({ note }) {
  return (
    <article className="card">
      <h3>{note.title}</h3>
      <p>{note.description}</p>
      <p><strong>Subject:</strong> {note.subject}</p>
      <p><strong>Department:</strong> {note.department}</p>
      <p><strong>Semester:</strong> {note.semester}</p>
      <p><strong>Status:</strong> {note.status}</p>
      <p><strong>Rating:</strong> {note.avgRating ?? 0}</p>
    </article>
  );
}
