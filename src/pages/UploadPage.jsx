import { useState } from 'react';
import { addDoc, collection } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { useNavigate } from 'react-router-dom';
import { db, storage, firebaseConfigured } from '../firebase/config';
import { useAuth } from '../context/AuthContext';

export default function UploadPage() {
  const { currentUser, profile } = useAuth();
  const [form, setForm] = useState({ title: '', description: '', department: '', semester: '', subject: '', tags: '', file: null });
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value, files } = event.target;
    setForm((prev) => ({ ...prev, [name]: files ? files[0] : value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!firebaseConfigured || !db || !storage || !currentUser || !form.file) return;

    const fileRef = ref(storage, `notes/${currentUser.uid}/${Date.now()}-${form.file.name}`);
    await uploadBytes(fileRef, form.file);
    const fileUrl = await getDownloadURL(fileRef);

    await addDoc(collection(db, 'notes'), {
      title: form.title,
      description: form.description,
      uploadedBy: currentUser.uid,
      department: form.department,
      semester: Number(form.semester),
      subject: form.subject,
      tags: form.tags.split(',').map((tag) => tag.trim()).filter(Boolean),
      fileUrl,
      status: 'pending',
      downloadCount: 0,
      avgRating: 0,
      createdAt: new Date(),
    });

    navigate('/library');
  };

  if (!firebaseConfigured) {
    return (
      <div className="page">
        <h2>Upload a Note</h2>
        <p>Firebase is not configured yet. Add your project credentials to the .env file to upload notes.</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Upload a Note</h2>
      <form className="form-grid" onSubmit={handleSubmit}>
        <input name="title" value={form.title} onChange={handleChange} placeholder="Title" required />
        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" required />
        <input name="department" value={form.department} onChange={handleChange} placeholder="Department" required />
        <input name="semester" value={form.semester} onChange={handleChange} placeholder="Semester" type="number" required />
        <input name="subject" value={form.subject} onChange={handleChange} placeholder="Subject" required />
        <input name="tags" value={form.tags} onChange={handleChange} placeholder="Tags (comma separated)" />
        <input name="file" onChange={handleChange} type="file" required />
        <button type="submit">Upload Note</button>
        <p>Profile: {profile?.name || 'Loading...'}</p>
      </form>
    </div>
  );
}
