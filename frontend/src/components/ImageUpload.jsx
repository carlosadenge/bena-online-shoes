import { useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL;
const MAX_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

function ImageUpload({ value, onChange }) {
  const { token } = useAuth();
  const inputRef = useRef(null);

  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  async function uploadFile(file) {
    setError('');
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Please choose a JPG, PNG or WebP image');
      return;
    }

    if (file.size > MAX_SIZE) {
      setError('Image must be smaller than 5MB');
      return;
    }

    const formData = new FormData();
    formData.append('image', file);

    setUploading(true);

    try {
      // Do not set Content-Type here. The browser sets it for file uploads.
      const res = await fetch(`${API_URL}/upload`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Upload failed');

      onChange(data.imageUrl);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    uploadFile(e.dataTransfer.files[0]);
  }

  function handleFileChange(e) {
    uploadFile(e.target.files[0]);
    e.target.value = '';
  }

  function openFilePicker() {
    inputRef.current.click();
  }

  return (
    <div className="image-upload">
      <div
        className={dragging ? 'dropzone dragging' : 'dropzone'}
        role="button"
        tabIndex={0}
        aria-label="Upload a shoe photo"
        onClick={openFilePicker}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openFilePicker();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        {uploading ? (
          <p>Uploading...</p>
        ) : value ? (
          <img src={value} alt="Shoe preview" className="upload-preview" />
        ) : (
          <p>Drag a photo here, or click to choose one</p>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        hidden
      />

      {value && !uploading && (
        <div className="upload-actions">
          <button type="button" className="link-button" onClick={openFilePicker}>
            Change photo
          </button>
          <button type="button" className="link-button" onClick={() => onChange('')}>
            Remove photo
          </button>
        </div>
      )}

      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default ImageUpload;