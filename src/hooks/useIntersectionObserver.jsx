import { useState, useEffect, useRef } from 'react';

/**
 * Hook personnalisé pour détecter quand un élément devient visible dans le viewport
 * @param {Object} options - Options pour l'IntersectionObserver
 * @param {boolean} options.enabled - Est-ce que l'observer est actif
 * @param {number} options.threshold - Seuil de visibilité de l'élément (0 à 1)
 * @param {string} options.rootMargin - Marge autour de la racine
 * @returns {[React.RefObject, boolean]} Référence à attacher à l'élément et état d'intersection
 */
function useIntersectionObserver({
  enabled = true,
  threshold = 0.1,
  rootMargin = '0px'
} = {}) {
  // EXERCICE 4 - Implémenter le hook useIntersectionObserver
  
  // 1. Créer un état pour suivre l'intersection
  const [isIntersecting, setIsIntersecting] = useState(false);
  
  // 2. Créer une référence pour l'élément à observer
  const elementRef = useRef(null);
  
  // 3. Configurer l'IntersectionObserver dans un useEffect
  useEffect(() => {
    // Ne rien faire si l'observer est désactivé ou si la référence n'est pas attachée
    if (!enabled) {
      setIsIntersecting(false);
      return;
    }
    
    const element = elementRef.current;
    if (!element) return;
    
    // Créer l'observer avec les options fournies
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Mettre à jour l'état quand l'élément entre ou sort du viewport
        setIsIntersecting(entry.isIntersecting);
      },
      {
        threshold,
        rootMargin
      }
    );
    
    // Commencer à observer l'élément
    observer.observe(element);
    
    // Nettoyer l'observer quand le composant se démonte ou quand les options changent
    return () => {
      observer.disconnect();
    };
  }, [enabled, threshold, rootMargin]);
  
  // 4. Retourner la référence et l'état d'intersection
  return [elementRef, isIntersecting];
}

export default useIntersectionObserver;