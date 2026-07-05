import React, { useMemo } from 'react';
import { useTheme } from '../context/ThemeContext';

/**
 * Composant d'affichage détaillé d'un post
 * @param {Object} props - Propriétés du composant
 * @param {Object} props.post - Le post à afficher
 * @param {Function} props.onClose - Fonction pour fermer les détails
 * @param {Function} props.onTagClick - Fonction appelée lors du clic sur un tag
 */
function PostDetails({ post, onClose, onTagClick }) {
  // EXERCICE 3 - Utiliser le hook useTheme
  const { isDark } = useTheme();

  // EXERCICE 3 - useMemo pour calculer les classes CSS selon le thème
  const themeClasses = useMemo(() => ({
    card: isDark ? 'bg-dark text-light border-secondary' : 'bg-white text-dark',
    cardHeader: isDark ? 'bg-dark border-secondary' : 'bg-light',
    badge: isDark ? 'bg-secondary text-light' : 'bg-light text-dark',
    button: isDark ? 'btn-outline-light' : 'btn-outline-dark',
    textMuted: isDark ? 'text-light-emphasis' : 'text-muted',
    tag: isDark ? 'badge bg-info text-dark' : 'badge bg-info text-white',
  }), [isDark]);

  if (!post) return null;

  // EXERCICE 4 - Gestionnaire pour le clic sur un tag
  const handleTagClick = (tag) => {
    if (onTagClick) {
      onTagClick(tag);
    }
  };

  return (
    <div className={`card mb-4 shadow ${themeClasses.card}`}>
      <div className={`card-header d-flex justify-content-between align-items-center ${themeClasses.cardHeader}`}>
        <h5 className="card-title mb-0">{post.title}</h5>
        <button 
          className={`btn btn-sm ${themeClasses.button}`}
          onClick={onClose}
          aria-label="Fermer"
        >
          <i className="bi bi-x-lg"></i>
        </button>
      </div>
      
      <div className="card-body">
        {/* EXERCICE 4 - Afficher le contenu du post */}
        <p className="card-text" style={{ lineHeight: '1.8', fontSize: '1.05rem' }}>
          {post.body}
        </p>
        
        <hr className={isDark ? 'border-secondary' : ''} />
        
        {/* EXERCICE 4 - Afficher les réactions et l'utilisateur */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div className="d-flex gap-3">
            <span className={`badge ${themeClasses.badge}`}>
              <i className="bi bi-hand-thumbs-up-fill me-1"></i>
              {post.reactions?.likes ?? 0} likes
            </span>
            <span className={`badge ${themeClasses.badge}`}>
              <i className="bi bi-hand-thumbs-down-fill me-1"></i>
              {post.reactions?.dislikes ?? 0} dislikes
            </span>
          </div>
          <div className={themeClasses.textMuted}>
            <i className="bi bi-eye me-1"></i>
            {post.views ?? 0} vues
          </div>
        </div>
        
        <div className={`d-flex align-items-center gap-2 mb-3 ${themeClasses.textMuted}`}>
          <i className="bi bi-person-circle"></i>
          <span>Publié par <strong>User #{post.userId}</strong></span>
        </div>
        
        {/* EXERCICE 4 - Afficher les tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="mt-3">
            <h6 className={themeClasses.textMuted}>
              <i className="bi bi-tags me-1"></i>
              Tags :
            </h6>
            <div className="d-flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className={`badge ${themeClasses.tag} cursor-pointer`}
                  onClick={() => handleTagClick(tag)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      handleTagClick(tag);
                    }
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
      
      <div className={`card-footer ${themeClasses.cardHeader}`}>
        <button 
          className={`btn btn-sm ${themeClasses.button}`}
          onClick={onClose}
        >
          <i className="bi bi-arrow-left me-1"></i>
          Retour à la liste
        </button>
      </div>
    </div>
  );
}

// EXERCICE 3 - Utiliser React.memo pour optimiser les rendus
export default React.memo(PostDetails);