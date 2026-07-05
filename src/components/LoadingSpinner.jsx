import React from 'react';

/**
 * Composant d'indicateur de chargement
 */
function LoadingSpinner() {
  return (
    <div className="d-flex justify-content-center my-4">
      <div
        className="spinner-border"
        role="status"
      >
        <span className="visually-hidden">Chargement...</span>
      </div>
    </div>
  );
}

export default LoadingSpinner;
