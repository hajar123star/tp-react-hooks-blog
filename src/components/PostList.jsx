import React, { useCallback, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import useIntersectionObserver from '../hooks/useIntersectionObserver';
import LoadingSpinner from './LoadingSpinner';
import { getTagColors, estimateReadingTime } from '../utils/tagColor';

/**
 * Composant d'affichage de la liste des posts
 * @param {Object} props - Propriétés du composant
 * @param {Array} props.posts - Liste des posts à afficher
 * @param {boolean} props.loading - Indicateur de chargement
 * @param {boolean} props.hasMore - Indique s'il y a plus de posts à charger
 * @param {Function} props.onLoadMore - Fonction pour charger plus de posts
 * @param {Function} props.onPostClick - Fonction appelée au clic sur un post
 * @param {Function} props.onTagClick - Fonction appelée au clic sur un tag
 * @param {boolean} props.infiniteScroll - Mode de défilement infini activé ou non
 */
function PostList({
  posts = [],
  loading = false,
  hasMore = false,
  onLoadMore,
  onPostClick,
  onTagClick,
  infiniteScroll = true
}) {
  // EXERCICE 3 - Utiliser le hook useTheme
  const { isDark } = useTheme();

  // EXERCICE 4 - Utiliser useIntersectionObserver pour le défilement infini
  const [loadMoreRef, isLoadMoreVisible] = useIntersectionObserver({
    enabled: infiniteScroll && hasMore && !loading,
    threshold: 0.1,
    rootMargin: '100px'
  });

  // EXERCICE 4 - Charger plus de posts quand l'élément sentinelle devient visible
  useEffect(() => {
    if (isLoadMoreVisible && hasMore && !loading) {
      onLoadMore();
    }
  }, [isLoadMoreVisible, hasMore, loading, onLoadMore]);

  // EXERCICE 3 - useCallback pour les gestionnaires d'événements
  const handlePostClick = useCallback((post) => {
    if (onPostClick) {
      onPostClick(post);
    }
  }, [onPostClick]);

  const handleTagClick = useCallback((e, tag) => {
    e.stopPropagation(); // Éviter de déclencher le clic sur le post
    if (onTagClick) {
      onTagClick(tag);
    }
  }, [onTagClick]);

  if (!loading && posts.length === 0) {
    return (
      <div className="post-list post-list--empty">
        <p className="post-list__empty-message">Aucun article ne correspond à cette recherche.</p>
      </div>
    );
  }

  return (
    <div className="post-list">
      <div className="post-list__grid">
        {posts.map((post, index) => {
          const primaryTag = post.tags?.[0] || 'article';
          const spine = getTagColors(primaryTag, isDark);
          const readingTime = estimateReadingTime(post.body);
          const isFeatured = index === 0;

          return (
            <article
              key={post.id}
              className={`post-card${isFeatured ? ' post-card--featured' : ''}`}
              style={{ '--spine-color': spine.color }}
              onClick={() => handlePostClick(post)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  handlePostClick(post);
                }
              }}
            >
              <p className="post-card__kicker">{primaryTag}</p>

              <div className="post-card__header">
                <h2 className="post-card__title">{post.title}</h2>
                <div className="post-card__meta">
                  <span>User #{post.userId}</span>
                  <span>{post.views} vues</span>
                  <span>{readingTime} min de lecture</span>
                </div>
              </div>

              <p className="post-card__body">
                {post.body.length > 200
                  ? `${post.body.substring(0, 200)}...`
                  : post.body}
              </p>

              <div className="post-card__footer">
                <div className="post-card__reactions">
                  <span className="post-card__likes">👍 {post.reactions?.likes ?? 0}</span>
                  <span className="post-card__dislikes">👎 {post.reactions?.dislikes ?? 0}</span>
                </div>

                {post.tags && post.tags.length > 0 && (
                  <div className="post-card__tags">
                    {post.tags.map((tag) => {
                      const tagColors = getTagColors(tag, isDark);
                      return (
                        <span
                          key={tag}
                          className="post-card__tag"
                          style={{
                            '--tag-color': tagColors.color,
                            '--tag-bg': tagColors.background,
                          }}
                          onClick={(e) => handleTagClick(e, tag)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              handleTagClick(e, tag);
                            }
                          }}
                        >
                          #{tag}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
      {/* Afficher le spinner de chargement */}
      {loading && <LoadingSpinner />}

      {/* EXERCICE 4 - Référence pour le défilement infini (sentinelle) */}
      {infiniteScroll && hasMore && !loading && (
        <div 
          ref={loadMoreRef} 
          className="post-list__sentinel" 
          style={{ height: '20px', marginTop: '20px' }}
        />
      )}

      {/* EXERCICE 1 - Bouton "Charger plus" pour le mode non-infini */}
      {!infiniteScroll && hasMore && !loading && (
        <div className="post-list__load-more">
          <button
            className="post-list__load-more-button"
            onClick={onLoadMore}
            type="button"
          >
            Charger plus
          </button>
        </div>
      )}
    </div>
  );
}

// EXERCICE 3 - React.memo pour optimiser les rendus
export default React.memo(PostList);