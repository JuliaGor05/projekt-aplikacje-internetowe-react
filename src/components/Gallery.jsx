import { useState } from 'react';

export default function Gallery({ images }) {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="gallery" className="gallery-section container">
      <h2 className="section-title">Galeria Zrzutów Ekranu</h2>
      <p className="section-subtitle">
        Moje ulubione ujęcia i momenty z gier. Kliknij zdjęcie, aby je powiększyć.
      </p>

      <div className="gallery-grid">
        {images.map((img) => (
          <img
            key={img.id}
            src={img.src}
            alt={img.alt}
            className="gallery-thumb"
            onClick={() => setSelectedImage(img)}
          />
        ))}
      </div>

      {selectedImage && (
        <div className="modal" onClick={() => setSelectedImage(null)}>
          <button
            type="button"
            className="modal-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Zamknij okno"
          >
            &times;
          </button>
          <img
            src={selectedImage.src}
            alt={selectedImage.alt}
            onClick={(e) => e.stopPropagation()}
          />
          <div className="modal-caption">{selectedImage.alt}</div>
        </div>
      )}
    </section>
  );
}