
import React from "react";
import { X } from "lucide-react";


function TrailerModal({ videoKey, onClose }) {
  if (!videoKey) return null;

  return (
    <div className="trailer-overlay" onClick={onClose}>
      <div
        className="trailer-container"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="trailer-close"
          onClick={onClose}
          aria-label="Close trailer"
        >
          <X size={28} />
        </button>

        <iframe
          src={`https://www.youtube.com/embed/${videoKey}?autoplay=1`}
          title="Movie Trailer"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}

export default TrailerModal;
