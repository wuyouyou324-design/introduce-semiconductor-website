import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../../app/useLanguage';
import { useRouter } from '../../app/useRouter';
import { buildSearchIndex, searchSite, type SearchCategory } from './searchIndex';
import styles from './SiteSearch.module.css';

export function SiteSearch() {
  const { language, t } = useLanguage();
  const { navigate } = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const searchItems = useMemo(() => buildSearchIndex(language), [language]);
  const results = useMemo(() => searchSite(searchItems, query), [query, searchItems]);
  const visibleResults = query.trim()
    ? results
    : searchItems.filter((item) => item.category === 'lab').slice(0, 4);

  const closeSearch = useCallback(() => {
    setIsOpen(false);
    setQuery('');
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsOpen(true);
      } else if (isOpen && event.key === 'Escape') {
        closeSearch();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [closeSearch, isOpen]);

  const categoryLabel: Record<SearchCategory, string> = {
    course: t.globalSearchCourse,
    lab: t.globalSearchLab,
    term: t.globalSearchTerm,
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        aria-label={t.globalSearchOpen}
        aria-keyshortcuts="Control+K Meta+K"
        onClick={() => setIsOpen(true)}
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 5 5" />
        </svg>
        <span>{t.globalSearchOpen}</span>
      </button>

      {isOpen && (
        <div
          className={styles.overlay}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeSearch();
          }}
        >
          <section
            className={styles.dialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby="global-search-title"
          >
            <div className={styles.dialogHeader}>
              <h2 id="global-search-title">{t.globalSearchOpen}</h2>
              <button
                type="button"
                className={styles.closeButton}
                aria-label={t.globalSearchClose}
                onClick={closeSearch}
              >
                ×
              </button>
            </div>

            <label className={styles.inputWrap}>
              <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 5 5" />
              </svg>
              <input
                ref={inputRef}
                type="search"
                role="searchbox"
                aria-label={t.globalSearchInputLabel}
                placeholder={t.globalSearchPlaceholder}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <kbd>ESC</kbd>
            </label>

            <p className={styles.resultsHeading} aria-live="polite">
              {query.trim() ? t.globalSearchResults : t.globalSearchSuggestions}
            </p>

            {visibleResults.length > 0 ? (
              <ul className={styles.resultsList}>
                {visibleResults.map((item) => (
                  <li key={`${item.category}-${item.id}`}>
                    <button
                      type="button"
                      className={styles.result}
                      aria-label={`${item.title}, ${categoryLabel[item.category]}`}
                      onClick={() => {
                        navigate(item.path);
                        closeSearch();
                      }}
                    >
                      <span className={styles.resultCopy}>
                        <span className={styles.resultTitle}>{item.title}</span>
                        <span className={styles.resultDescription}>{item.description}</span>
                      </span>
                      <span className={styles.category}>{categoryLabel[item.category]}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.emptyState}>{t.globalSearchNoResults}</p>
            )}
          </section>
        </div>
      )}
    </>
  );
}
