import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFilm,
  faXmark,
  faMagnifyingGlass,
  faHourglass,
} from "@fortawesome/free-solid-svg-icons";
import styles from './Home.module.css'

function Home() {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMenu=() => {
    setIsMenuOpen((prev) => !prev);
  }

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    const trimmed = query.trim();

    if (trimmed.length <= 1 || isLoading) return; 
    
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      navigate(`/search?q=${encodeURIComponent(trimmed)}`)
    }, 1750);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch(e);
    }
  }

  return (
    <div>
      <header className={styles.navbar}>
        <div 
          id={styles.phoneNav} 
          className={`${styles['phone-nav']} ${isMenuOpen ? styles.active : ''}`}
          >
          <div className={styles['side-menu']} onClick={toggleMenu}>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
          </div>
          <div className={styles['close-btn']} onClick={toggleMenu}>
            <FontAwesomeIcon icon={faXmark} className={styles['fa-xmark']} />
          </div>
          <div className={styles['menu-overlay']}>
            <Link to="/search" className={`${styles['nav-link']} ${styles['link-main']}`}>
              Movies
            </Link>
            <Link to="/" className={styles['nav-link']}>
              TV Shows
            </Link>
            <Link to="/" className={styles['nav-link']}>
              Watch
            </Link>
          </div>
        </div>
        <div className={`flex ${styles['content-wrapper']} justify-between align-center`}>
          <div className={styles.logo}>
            <Link to="/" className={styles['logo-link']}>
              <FontAwesomeIcon icon={faFilm} className={styles['fa-film']}/>
              <p className={styles['logo-text']}>OMDb</p>
            </Link>
          </div>
          <div className={`${styles.links} justify-between align-center`}>
            <Link to="/search" className={`${styles['nav-link']} ${styles['link-main']}`}>
              Movies
            </Link>
            <Link to="/" className={styles['nav-link']}>
              TV Shows
            </Link>
            <Link to="/" className={styles['nav-link']}>
              Watch
            </Link>
          </div>
        </div>
      </header>
      <div className={styles['landing-page']}>
        <div className={`${styles['content-wrapper']} flex-col justify-between align-center`}>
          <div className={`flex flex-col align-center`}>
            <h1 className={styles.heading}>Welcome to America's most awarded movie streaming platform</h1>
            <h2 className={styles.subheading}>Search your favorite movies with OMDb</h2>
            <form onSubmit={handleSearch} className={styles['input-wrapper']}>
              <input
                className={styles.input}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search by Title, Year, or Director"
                disabled={isLoading}
              />
              <button
                type="submit"
                id={styles['search-btn']}
                className={`${styles['not-loading']} ${isLoading ? styles['is-hidden'] : ''}`}
              >
                <FontAwesomeIcon icon={faMagnifyingGlass} className={styles['fa-magnifying-glass']}/>
              </button>
              <button
                type="button" 
                id={styles['loading-btn']} 
                className={`${styles.loading} ${!isLoading ? styles['is-hidden'] : ''}`}
                disabled
                >
                <FontAwesomeIcon icon={faHourglass} className={styles['fa-hourglass']}/>
              </button>
            </form>
          </div>
        </div>
        <img
          className={styles.drawing}
          src="/assets/undraw_horror-movie_9020.svg"
          alt="drawing of girls watching movie"
        />
      </div>
    </div>
  );
};

export default Home;
