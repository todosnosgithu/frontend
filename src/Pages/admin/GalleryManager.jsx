// GalleryManager.jsx
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  Trash2,
  Move,
  X,
  Plus,
  Image as ImageIcon,
  AlertCircle,
} from "lucide-react";
import "./GalleryManager.css";

export default function GalleryManager() {
  const [photos, setPhotos] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const storedPhotos = JSON.parse(localStorage.getItem("galeria_fotos") || "[]");
    setPhotos(storedPhotos);
  }, []);

  const savePhotos = (newPhotos) => {
    setPhotos(newPhotos);
    localStorage.setItem("galeria_fotos", JSON.stringify(newPhotos));
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setUploading(true);

    const newPhotos = [];
    let processed = 0;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        newPhotos.push({
          id: Date.now() + Math.random(),
          url: reader.result,
          name: file.name,
          size: file.size,
          date: new Date().toISOString(),
        });
        processed++;

        if (processed === files.length) {
          savePhotos([...photos, ...newPhotos]);
          setUploading(false);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const deletePhoto = (id) => {
    const newPhotos = photos.filter((p) => p.id !== id);
    savePhotos(newPhotos);
    setSelectedPhoto(null);
  };

  const copyToClipboard = (url) => {
    navigator.clipboard.writeText(url);
    alert("URL da imagem copiada!");
  };

  return (
    <div className="gallery-manager">
      <div className="manager-header">
        <h1>Galeria de Fotos</h1>
        <p>Gerencie as imagens exibidas na página de Portfólio</p>
      </div>

      <div className="gallery-actions">
        <button
          className="upload-btn"
          onClick={() => fileInputRef.current.click()}
        >
          <Upload size={18} />
          Adicionar Fotos
        </button>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileUpload}
          style={{ display: "none" }}
        />
      </div>

      {uploading && (
        <div className="upload-progress">
          <div className="progress-bar"></div>
          <p>A carregar imagens...</p>
        </div>
      )}

      <div className="gallery-grid">
        <AnimatePresence>
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              className="gallery-item"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedPhoto(photo)}
            >
              <img src={photo.url} alt={photo.name} />
              <div className="gallery-overlay">
                <button
                  className="delete-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    deletePhoto(photo.id);
                  }}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {photos.length === 0 && !uploading && (
          <div className="empty-gallery">
            <ImageIcon size={48} />
            <p>Nenhuma foto na galeria</p>
            <button onClick={() => fileInputRef.current.click()}>
              Adicionar primeira foto
            </button>
          </div>
        )}
      </div>

      {/* Modal de visualização */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="photo-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              className="modal-content"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setSelectedPhoto(null)}>
                <X size={24} />
              </button>
              <img src={selectedPhoto.url} alt={selectedPhoto.name} />
              <div className="modal-info">
                <p>{selectedPhoto.name}</p>
                <div className="modal-actions">
                  <button onClick={() => copyToClipboard(selectedPhoto.url)}>
                    Copiar URL
                  </button>
                  <button
                    className="delete-modal"
                    onClick={() => deletePhoto(selectedPhoto.id)}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}