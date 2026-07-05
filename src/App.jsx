import React, { useState, useCallback, useEffect } from 'react';
import './App.css';
import PostList from './components/PostList';
import PostSearch from './components/PostSearch';
import PostDetails from './components/PostDetails';
import ThemeToggle from './components/ThemeToggle';
import { useTheme } from './context/ThemeContext';
import usePosts from './hooks/usePosts';
import useLocalStorage from './hooks/useLocalStorage';

function App() {
  // État local pour la recherche
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('');

  // EXERCICE 4 - État pour le post sélectionné (modal de détails)
  const [selectedPost, setSelectedPost] = useState(null);

  // EXERCICE 3 - Récupérer le thème actuel
  const { isDark } = useTheme();

  useEffect(() => {
    document.body.classList.toggle('dark-mode', isDark);
  }, [isDark]);

  // EXERCICE 2 - Utiliser useLocalStorage pour le mode de défilement
  const [infiniteScroll, setInfiniteScroll] = useLocalStorage('blog-infinite-scroll', false);

  // EXERCICE 1 & 3 - usePosts retourne maintenant aussi availableTags (useMemo)
  const { posts, loading, error, hasMore, loadMore, availableTags } = usePosts({
    searchTerm,
    tag: selectedTag,
    limit: 10,
    infinite: infiniteScroll
  });

  const handleSearchChange = useCallback((term) => {
    setSearchTerm(term);
  }, []);

  const handleTagSelect = useCallback((tag) => {
    setSelectedTag(tag);
  }, []);

  // EXERCICE 4 - Gestionnaire pour le clic sur un post (ouvrir les détails)
  const handlePostClick = useCallback((post) => {
    setSelectedPost(post);
  }, []);

  // EXERCICE 4 - Gestionnaire pour le clic sur un tag dans un post
  const handleTagClick = useCallback((tag) => {
    setSelectedTag(tag);
  }, []);

  // EXERCICE 4 - Gestionnaire pour fermer le modal de détails
  const handleCloseDetails = useCallback(() => {
    setSelectedPost(null);
  }, []);

  const handleToggleInfiniteScroll = useCallback(() => {
    setInfiniteScroll((prev) => !prev);
  }, [setInfiniteScroll]);

  const today = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className={`blog-app ${isDark ? 'theme-dark' : 'theme-light'}`}>
      <header>
        <div className="masthead">
          <div>
            <p className="masthead__kicker">Édition du jour</p>
            <h1 className="masthead__title">Blog</h1>
          </div>
          <p className="masthead__date">{today}</p>
        </div>
        <div className="masthead__rule">
          <span>{posts.length} article{posts.length > 1 ? 's' : ''} affiché{posts.length > 1 ? 's' : ''}</span>
          <ThemeToggle />
        </div>
      </header>

      <main>
        <PostSearch
          onSearch={handleSearchChange}
          onTagSelect={handleTagSelect}
          availableTags={availableTags}
          selectedTag={selectedTag}
        />

        <div className="toolbar__scroll-mode" style={{ marginBottom: '1.5rem', justifyContent: 'flex-end', display: 'flex' }}>
          <label htmlFor="infiniteScrollToggle" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer' }}>
            Défilement infini
            <input
              type="checkbox"
              id="infiniteScrollToggle"
              className="toolbar__switch"
              checked={infiniteScroll}
              onChange={handleToggleInfiniteScroll}
            />
          </label>
        </div>

        {error && (
          <div className="alert-danger" role="alert">
            Erreur : {error}
          </div>
        )}

        {/* EXERCICE 4 - Afficher PostDetails quand un post est sélectionné */}
        {selectedPost && (
          <PostDetails
            post={selectedPost}
            onClose={handleCloseDetails}
            onTagClick={(tag) => {
              handleTagClick(tag);
              handleCloseDetails();
            }}
          />
        )}

        <PostList
          posts={posts}
          loading={loading}
          hasMore={hasMore}
          onLoadMore={loadMore}
          onPostClick={handlePostClick}
          onTagClick={handleTagClick}
          infiniteScroll={infiniteScroll}
        />
      </main>

      <footer className="site-footer">
        TP React Hooks — Blog &middot; {new Date().getFullYear()}
      </footer>
    </div>
  );
}

export default App;