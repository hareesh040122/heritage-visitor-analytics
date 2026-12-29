import { useState } from 'react';

function GalleryUpload() {
  const [galleryId, setGalleryId] = useState('');
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState('');

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!galleryId || !image) {
      setMessage('Please enter Gallery ID and select an image');
      return;
    }

    const formData = new FormData();
    formData.append('image', image);

    try {
      const response = await fetch(
        `https://heritage-visitor-analytics.onrender.com/api/galleries/${galleryId}/upload`,
        {
          method: 'POST',
          body: formData
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage('Image uploaded successfully!');
        setImage(null);
        e.target.reset();
      } else {
        setMessage(data.message || 'Upload failed');
      }
    } catch (error) {
      setMessage('Unable to connect to server');
    }
  };

  return (
    <div className="upload-container">
      <h2>Gallery Image Upload</h2>

      <form onSubmit={handleUpload}>
        <label>Gallery ID</label>
        <input
          type="text"
          value={galleryId}
          onChange={(e) => setGalleryId(e.target.value)}
          placeholder="Enter Gallery ID"
          required
        />

        <label>Select Image</label>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => setImage(e.target.files[0])}
          required
        />

        <button type="submit">Upload Image</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default GalleryUpload;