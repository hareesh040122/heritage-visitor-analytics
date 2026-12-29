
import { useState } from 'react';

function AIGalleryCreator() {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const API_URL = 'http://localhost:5000';

  const generateDescription = async () => {
    if (!name.trim() || !location.trim()) {
      setMessage('Please enter gallery name and location');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const response = await fetch(
        `${API_URL}/api/ai/generate-gallery-description`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            galleryName: name,
            location: location
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'AI generation failed');
      }

      setDescription(data.description);
      setMessage('AI description generated successfully!');
    } catch (error) {
      setMessage(error.message || 'Unable to connect to server');
    } finally {
      setLoading(false);
    }
  };

  const saveGallery = async (e) => {
    e.preventDefault();

    if (!name.trim() || !location.trim() || !description.trim()) {
      setMessage('Please fill all fields');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/galleries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name,
          location,
          description
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Gallery creation failed');
      }

      setMessage('Gallery created successfully!');
      setName('');
      setLocation('');
      setDescription('');
    } catch (error) {
      setMessage(error.message || 'Unable to save gallery');
    }
  };

  return (
    <div className="upload-container">
      <h2>AI Gallery Creator</h2>

      <form onSubmit={saveGallery}>
        <label>Gallery Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter gallery name"
          required
        />

        <label>Location</label>
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Enter location"
          required
        />

        <button
          type="button"
          onClick={generateDescription}
          disabled={loading}
        >
          {loading ? 'Generating...' : 'Generate Description with AI'}
        </button>

        <label>Gallery Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="AI-generated description will appear here"
          rows="6"
          required
        />

        <button type="submit">Save Gallery</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default AIGalleryCreator;
