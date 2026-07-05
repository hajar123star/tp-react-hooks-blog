import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import useDebounce from './useDebounce';

/**
 * Hook personnalisé pour gérer les posts du blog
 * @param {Object} options - Options de configuration
 * @param {string} options.searchTerm - Terme de recherche
 * @param {string} options.tag - Tag à filtrer
 * @param {number} options.limit - Nombre d'éléments par page
 * @param {boolean} options.infinite - Mode de chargement infini vs pagination
 * @returns {Object} État et fonctions pour gérer les posts
 */
function usePosts({ searchTerm = '', tag = '', limit = 10, infinite = true } = {}) {
  // État local pour les posts
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);

  // EXERCICE 4 - État pour le post sélectionné (détail)
  const [selectedPost, setSelectedPost] = useState(null);
  const [selectedPostLoading, setSelectedPostLoading] = useState(false);
  const [selectedPostError, setSelectedPostError] = useState(null);

  // EXERCICE 2 - Débouncer le terme de recherche
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const skip = (page - 1) * limit;

  const isFirstRender = useRef(true);
  // EXERCICE 2 - Référence pour tracker le mode précédent
  const prevInfiniteRef = useRef(infinite);

  // EXERCICE 3 - useCallback pour construire l'URL de l'API
  const buildApiUrl = useCallback((currentSkip = 0) => {
    let url = `https://dummyjson.com/posts?limit=${limit}&skip=${currentSkip}`;

    if (debouncedSearchTerm) {
      url = `https://dummyjson.com/posts/search?q=${encodeURIComponent(debouncedSearchTerm)}&limit=${limit}&skip=${currentSkip}`;
    } else if (tag) {
      url = `https://dummyjson.com/posts/tag/${encodeURIComponent(tag)}?limit=${limit}&skip=${currentSkip}`;
    }

    return url;
  }, [debouncedSearchTerm, tag, limit]);

  // EXERCICE 2 - CORRECTION: Mode infini vs pagination
  const fetchPosts = useCallback(async (reset = false) => {
    try {
      setLoading(true);
      setError(null);

      const currentSkip = reset ? 0 : skip;
      const url = buildApiUrl(currentSkip);

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      const data = await response.json();

      // EXERCICE 2 - Mode infini: accumuler, Mode pagination: remplacer
      if (infinite) {
        if (reset) {
          setPosts(data.posts);
        } else {
          setPosts((prev) => [...prev, ...data.posts]);
        }
      } else {
        // Mode pagination: toujours remplacer
        setPosts(data.posts);
      }

      setTotal(data.total);
      setHasMore(data.posts.length === limit && (currentSkip + data.posts.length) < data.total);

      if (reset) setPage(1);
    } catch (err) {
      setError(err.message || 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  }, [skip, limit, buildApiUrl, infinite]);

  // EXERCICE 2 - Détecter le changement de mode infinite et réinitialiser
  useEffect(() => {
    if (prevInfiniteRef.current !== infinite) {
      setPosts([]);
      setPage(1);
      setHasMore(false);
      prevInfiniteRef.current = infinite;
    }
  }, [infinite]);

  // EXERCICE 1 & 2 - useEffect pour charger les posts quand les filtres changent
  useEffect(() => {
    setPage(1);
    fetchPosts(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearchTerm, tag, limit]);

  // EXERCICE 1 - useEffect pour charger la page suivante quand page change
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (page > 1) {
      fetchPosts(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      setPage((prev) => prev + 1);
    }
  }, [loading, hasMore]);

  // EXERCICE 3 - useMemo pour calculer les tags uniques à partir des posts chargés
  const availableTags = useMemo(() => {
    const tagsSet = new Set();
    posts.forEach((post) => {
      post.tags?.forEach((t) => tagsSet.add(t));
    });
    return Array.from(tagsSet).sort();
  }, [posts]);

  // EXERCICE 4 - Fonction pour charger un post par son ID
  const fetchPostById = useCallback(async (postId) => {
    if (!postId) return;

    try {
      setSelectedPostLoading(true);
      setSelectedPostError(null);

      const response = await fetch(`https://dummyjson.com/posts/${postId}`);
      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      const data = await response.json();
      setSelectedPost(data);
    } catch (err) {
      setSelectedPostError(err.message || 'Erreur lors du chargement du post');
      setSelectedPost(null);
    } finally {
      setSelectedPostLoading(false);
    }
  }, []);

  // EXERCICE 4 - Fonction pour fermer le post sélectionné
  const clearSelectedPost = useCallback(() => {
    setSelectedPost(null);
    setSelectedPostError(null);
  }, []);

  return {
    posts,
    loading,
    error,
    page,
    total,
    hasMore,
    loadMore,
    setPage,
    availableTags,
    // EXERCICE 4 - Retourner les nouveaux états et fonctions
    selectedPost,
    selectedPostLoading,
    selectedPostError,
    fetchPostById,
    clearSelectedPost,
  };
}

export default usePosts;