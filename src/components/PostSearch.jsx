import React, { useState, useCallback } from 'react';
// TODO: Exercice 3 - Importer useTheme (non requis ici, le style suit les tokens CSS)

/**
 * Composant de recherche de posts
 * @param {Object} props - Propriétés du composant
 * @param {Function} props.onSearch - Fonction appelée lors de la saisie
 * @param {Function} props.onTagSelect - Fonction appelée lors de la sélection d'un tag
 * @param {Array} props.availableTags - Liste des tags disponibles
 * @param {string} props.selectedTag - Tag actuellement sélectionné
 */
function PostSearch({
  onSearch,
  onTagSelect,
  availableTags = [],
  selectedTag = ''
}) {
  const [searchInput, setSearchInput] = useState('');

  // EXERCICE 1 - Gestionnaire pour effacer la recherche
  const handleClearSearch = useCallback(() => {
    setSearchInput('');
    onSearch('');
  }, [onSearch]);

  // EXERCICE 3 - useCallback pour optimiser le gestionnaire
  const handleSearchChange = useCallback((e) => {
    const value = e.target.value;
    setSearchInput(value);
    onSearch(value);
  }, [onSearch]);

  return (
    <div className="toolbar">
      <div className="toolbar__row">
        <div className="toolbar__field" style={{ flex: '2 1 320px' }}>
          <i className="bi bi-search"></i>
          <input
            type="text"
            className="toolbar__input"
            placeholder="Rechercher des articles..."
            value={searchInput}
            onChange={handleSearchChange}
            aria-label="Rechercher"
          />
          {searchInput && (
            <button
              className="toolbar__clear"
              type="button"
              onClick={handleClearSearch}
              aria-label="Effacer la recherche"
              title="Effacer la recherche"
            >
              <i className="bi bi-x-lg"></i>
            </button>
          )}
        </div>

        <div className="toolbar__field">
          <i className="bi bi-tags"></i>
          <select
            className="toolbar__select"
            value={selectedTag}
            onChange={(e) => onTagSelect(e.target.value)}
            aria-label="Filtrer par tag"
          >
            <option value="">Tous les tags</option>
            {availableTags.map((tag) => (
              <option key={tag} value={tag}>
                {tag.charAt(0).toUpperCase() + tag.slice(1)}
              </option>
            ))}
          </select>
          {selectedTag && (
            <button
              className="toolbar__clear"
              type="button"
              onClick={() => onTagSelect('')}
              aria-label="Réinitialiser le filtre"
              title="Réinitialiser le filtre"
            >
              <i className="bi bi-x-lg"></i>
            </button>
          )}
        </div>
      </div>

      {(searchInput || selectedTag) && (
        <div className="active-filters">
          <span>Filtres actifs</span>
          {searchInput && (
            <span className="chip">
              Recherche : "{searchInput}"
              <button onClick={handleClearSearch} aria-label="Retirer la recherche">
                <i className="bi bi-x"></i>
              </button>
            </span>
          )}
          {selectedTag && (
            <span className="chip">
              #{selectedTag}
              <button onClick={() => onTagSelect('')} aria-label="Retirer le filtre tag">
                <i className="bi bi-x"></i>
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
}

// EXERCICE 3 - React.memo pour optimiser les rendus
export default React.memo(PostSearch);
