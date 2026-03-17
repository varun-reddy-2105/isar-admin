// src/admin/pages/AddGallery.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AddGallery.css";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;
const FILE_BASE_URL = process.env.REACT_APP_FILE_BASE_URL;

const AddGallery = () => {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [caption, setCaption] = useState("");
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");
  const [galleryList, setGalleryList] = useState([]);

  const token = localStorage.getItem("adminToken");

  // FETCH ALL IMAGES
  const fetchGallery = async () => {
    const res = await axios.get(`${API_BASE_URL}/gallery`);
    setGalleryList(res.data);
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  // UPLOAD
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image || !caption || !category) return alert("Fill all fields");

    const formData = new FormData();
    formData.append("title", caption);
    formData.append("category", category);
    formData.append("image", image);

    try {
      await axios.post(`${API_BASE_URL}/gallery`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage("Image uploaded successfully");
      setImage(null);
      setPreview("");
      setCaption("");
      setCategory("");
      fetchGallery();
    } catch (err) {
      setMessage("Upload failed");
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this image?")) return;

    await axios.delete(`${API_BASE_URL}/gallery/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    fetchGallery();
  };

  return (
    <div className="add-gallery">
      <h1>Gallery Management</h1>

      {message && <p className="success-message">{message}</p>}

      {/* UPLOAD FORM */}
      <form onSubmit={handleSubmit}>
        <input type="file" onChange={(e) => {
  const file = e.target.files?.[0];
  if (!file) return;

  if (preview) {
    URL.revokeObjectURL(preview);
  }

  setImage(file);
  setPreview(URL.createObjectURL(file));
}}
required />

        {preview && <img src={preview} alt="preview" className="preview-img" />}

        <input
          type="text"
          placeholder="Caption"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          required
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)} required>
          <option value="">Select Category</option>
          <option value="Institute">Institute</option>
          <option value="Designs">Designs</option>
          <option value="3D Printers / Services">3D Printers / Services</option>
        </select>

        <button type="submit">Add Image</button>
      </form>

      {/* IMAGE LIST */}
      <h2 style={{ marginTop: "30px" }}>All Gallery Images</h2>

      <div className="gallery-grid">
        {galleryList.map((img) => (
          <div key={img._id} className="gallery-card">
            <img src={`${FILE_BASE_URL}${img.image}`} alt={img.title} />
            <p>{img.title}</p>
            <small>{img.category}</small>
            <button className="delete-btn" onClick={() => handleDelete(img._id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AddGallery;
