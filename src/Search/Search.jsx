import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import MoviePoster from "./Skeleton.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFilm,
  faXmark,
  faMagnifyingGlass,
} from "@fortawesome/free-solid-svg-icons";
import styles from "./Search.module.css";

const apikey = process.env.REACT_APP_OMDB_API_KEY;

const TRENDING_MOVIES = [
  {
    imdbID: "tt3896198",
    Title: "Guardians of the Galaxy Vol. 2",
    Year: "2017",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNWE5MGI3MDctMmU5Ni00YzI2LWEzMTQtZGIyZDA5MzQzNDBhXkEyXkFqcGc@._V1_QL75_UX380_CR0,1,380,562_.jpg",
  },
  {
    imdbID: "tt1905041",
    Title: "Fast & Furious 6",
    Year: "2013",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTM3NTg2NDQzOF5BMl5BanBnXkFtZTcwNjc2NzQzOQ@@._V1_SX300.jpg",
  },
  {
    imdbID: "tt1013752",
    Title: "Fast & Furious",
    Year: "2009",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BM2Y1YzhkNzUtMzhmZC00OTFkLWJjZDktMWYzZmQ0Y2Y5ODcwXkEyXkFqcGc@._V1_SX300.jpg",
  },
  {
    imdbID: "tt0892769",
    Title: "How to Train Your Dragon",
    Year: "2010",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjA5NDQyMjc2NF5BMl5BanBnXkFtZTcwMjg5ODcyMw@@._V1_SX300.jpg",
  },
  {
    imdbID: "tt0859163",
    Title: "The Mummy: Tomb of the Dragon Emperor",
    Year: "2008",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTU4NDIzMDY1OV5BMl5BanBnXkFtZTcwNjQxMzk3MQ@@._V1_SX300.jpg",
  },
  {
    imdbID: "tt0848228",
    Title: "The Avengers",
    Year: "2012",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNGE0YTVjNzUtNzJjOS00NGNlLTgxMzctZTY4YTE1Y2Y1ZTU4XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg",
  },
  {
    imdbID: "tt0317219",
    Title: "Cars",
    Year: "2006",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTg5NzY0MzA2MV5BMl5BanBnXkFtZTYwNDc3NTc2._V1_SX300.jpg",
  },
  {
    imdbID: "tt0348150",
    Title: "Superman Returns",
    Year: "2006",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjg1ZGRiMTEtYmU4Zi00NTkwLWJmODQtMjU3MTAyMGQ2OGZlXkEyXkFqcGc@._V1_SX300.jpg",
  },
];

function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [query, setQuery] = useState(initialQuery);
  const [originalMovies, setOriginalMovies] = useState(TRENDING_MOVIES);
  const [displayedMovies, setDisplayedMovies] = useState(TRENDING_MOVIES);
  const [sortOption, setSortOption] = useState("");

  const [isLoading, setIsLoading] = useState(true);
  const [hasSearched, setHasSearched] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const applySort = (moviesList, sortValue) => {
    const sorted = [...moviesList];
    if (sortValue === "A-Z") {
      sorted.sort((a, b) => a.Title.localeCompare(b.Title));
    } else if (sortValue === "Z-A") {
      sorted.sort((a, b) => b.Title.localeCompare(a.Title));
    } else if (sortValue === "Newest First") {
      sorted.sort((a, b) => parseInt(b.Year, 10) - parseInt(a.Year, 10));
    } else if (sortValue === "Oldest First") {
      sorted.sort((a, b) => parseInt(a.Year, 10) - parseInt(b.Year, 10));
    }
    return sorted;
  };

  useEffect(() => {
    const urlQuery = searchParams.get("q") || "";
    setQuery(urlQuery);

    if (!urlQuery) {
      setIsLoading(false);
      setHasSearched(false);
      setStatusMessage("");
      setOriginalMovies(TRENDING_MOVIES);
      setDisplayedMovies(TRENDING_MOVIES);
      return;
    }

    if (urlQuery.trim().length <= 1) {
      setIsLoading(false);
      setHasSearched(true);
      setOriginalMovies([]);
      setDisplayedMovies([]);
      setStatusMessage("Not enough characters...");
      return;
    }

    setIsLoading(true);
    setHasSearched(true);
    setStatusMessage("");
    setDisplayedMovies([]);

    const timer = setTimeout(async () => {
      try {
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=${apikey}&s=${encodeURIComponent(urlQuery)}`,
        );
        const data = await response.json();
        const movies = data.Search || [];

        setIsLoading(false);

        if (movies.length > 0) {
          setOriginalMovies(movies);
          setDisplayedMovies(movies);
        } else {
          setOriginalMovies([]);
          setDisplayedMovies([]);
          setStatusMessage("No movies found :(");
        }
      } catch (error) {
        setIsLoading(false);
        setStatusMessage("Something went wrong. Please try again later.");
        console.error(error);
      }
    }, 850); //Gives the skeleton state a smooth, visible transition

    return () => clearTimeout(timer);
  }, [searchParams]);

  useEffect(() => {
    setDisplayedMovies(applySort(originalMovies, sortOption));
  }, [originalMovies, sortOption]);

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      setSearchParams({ q: trimmed });
    } else {
      setSearchParams({});
    }
  };

  const handleSortChange = (e) => {
    const newSort = e.target.value;
    setSortOption(newSort);
    if (displayedMovies.length > 0) {
      setDisplayedMovies(applySort(displayedMovies, newSort));
    }
  };

  const handleReset = () => {
    setSortOption("");
    if (originalMovies.length > 0) {
      setDisplayedMovies([...originalMovies]);
    }
  };

  return (
    <>
      <div id={styles.app}>
        <div className={"flex flex-col"}>
          {/* Nav section */}
          <div className={`${styles.navbar} flex flex-col`}>
            <div
              id={styles.phoneNav}
              className={`${styles["phone-nav"]} ${isMenuOpen ? styles.active : ""}`}
            >
              <div className={styles["side-menu"]} onClick={toggleMenu}>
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
              <div className={styles["close-btn"]} onClick={toggleMenu}>
                <FontAwesomeIcon
                  icon={faXmark}
                  className={styles["fa-xmark"]}
                />
              </div>
              <div className={styles["menu-overlay"]}>
                <Link
                  to="/search"
                  onClick={toggleMenu}
                  className={`${styles.link} ${styles["link-main"]}`}
                >
                  Movies
                </Link>
                <Link to="/" className={styles.link}>
                  TV Shows
                </Link>
                <Link to="/" className={styles.link}>
                  Watch
                </Link>
              </div>
            </div>
            <div
              className={`flex ${styles["content-wrapper"]} justify-between align-center`}
            >
              <div className={styles.logo}>
                <Link to="/" className={styles["logo-link"]}>
                  <FontAwesomeIcon icon={faFilm} className={"fa-film"} />
                  <p className={styles["logo-text"]}>OMDb</p>
                </Link>
              </div>
              <div className={`${styles.links}  align-center`}>
                <Link
                  to="/search"
                  className={`${styles["nav-link"]} ${styles["link-main"]}`}
                >
                  Movies
                </Link>
                <Link to="/" className={styles["nav-link"]}>
                  TV Shows
                </Link>
                <Link to="/" className={styles["nav-link"]}>
                  Watch
                </Link>
              </div>
            </div>
            <div
              className={`${styles["content-wrapper"]} flex-col align-center`}
            >
              {/* Search section */}
              <h1 className={styles.heading}>Browse our trending movies</h1>
              <form onSubmit={handleSearch} className={styles["input-wrap"]}>
                <input
                  type="text"
                  id={styles["search-input"]}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by Title, Year, or Director"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  className={`${styles.btn} ${styles["search-wrapper"]} flex align-center`}
                  id={styles["search-button"]}
                  disabled={isLoading}
                >
                  <FontAwesomeIcon
                    icon={faMagnifyingGlass}
                    className={styles["fa-magnifying-glass"]}
                  />
                </button>
              </form>
            </div>
            <div className={styles.overlay}></div>
          </div>

          <section id={styles.search}>
            <div
              id={styles.filter}
              className={`${styles["content-wrapper"]} justify-between`}
            >
              {/* Filter section */}
              <h2 className={styles["search-info"]}>
                {hasSearched && !isLoading && displayedMovies.length > 0 && (
                  <span className={styles["success-state"]}>
                    Search results for &ldquo;{searchParams.get("q")}&rdquo;
                  </span>
                )}
                {!hasSearched && !isLoading && (
                  <span className={styles["success-state"]}>
                    Trending Movies:
                  </span>
                )}
              </h2>
              {!isLoading && displayedMovies.length > 0 && (
                <div className={styles["sorting-bar"]}>
                  <select
                    id={styles["sort-by"]}
                    className={styles["form-control"]}
                    value={sortOption}
                    onChange={handleSortChange}
                  >
                    <option value="" disabled>
                      Sort
                    </option>
                    <option value="A-Z">Title: A-Z</option>
                    <option value="Z-A">Title: Z-A</option>
                    <option value="Newest First">Year: Newest First</option>
                    <option value="Oldest First">Year: Oldest First</option>
                  </select>
                  <button
                    type="button"
                    id={styles["reset-filter"]}
                    className={`${styles.btn} ${styles["btn-secondary"]}`}
                    onClick={handleReset}
                  >
                    Reset
                  </button>
                </div>
              )}
            </div>
            <div>
              <div className={styles["content-wrapper"]}>
                {/* Skeleton Loading Grid (Renders 8 placeholder cards while fetching) */}
                {isLoading && (
                  <div id={styles["movie-list"]}>
                    {Array.from({ length: 8 }).map((_, index) => (
                      <div key={index} className={styles.movie}>
                        <div
                          className={`${styles["movie__img--wrapper"]} ${styles.skeleton}`}
                        />
                        <div
                          className={`${styles["skeleton-title"]} ${styles.skeleton}`}
                        />
                        <div
                          className={`${styles["skeleton-year"]} ${styles.skeleton}`}
                        />
                      </div>
                    ))}
                  </div>
                )}
                {!isLoading && statusMessage && <p>{statusMessage}</p>}

                {!isLoading && displayedMovies.length > 0 && (
                  <div id={styles["movie-list"]}>
                    {displayedMovies.map((movie) => (
                      <div key={movie.imdbID} className={styles.movie}>
                        <Link
                          to={`/details/${movie.imdbID}`}
                          className={styles["movie__img--wrapper"]}
                        >
                          <MoviePoster
                            poster={movie.Poster}
                            title={movie.Title}
                          />
                        </Link>
                        <div className={styles["movie__title"]}>
                          {movie.Title}
                        </div>
                        <p className={styles["movie__year"]}>{movie.Year}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
        <footer>
          <div className={styles["footer__copyright"]}>
            Copyright &copy; 2026 F.Souid
          </div>
        </footer>
      </div>
    </>
  );
}

export default Search;
