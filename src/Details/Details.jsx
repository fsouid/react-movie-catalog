import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import styles from "./Details.module.css";

const apiKey = process.env.REACT_APP_OMDB_API_KEY;

const Details = () => {
  const { imdbID } = useParams();
  const navigate = useNavigate();
  const [detailData, setDetailData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {

    if (!imdbID) return;

    setIsLoading(true);
    setDetailData(null);

    const timer = setTimeout(async () => {
      try {
        const params = new URLSearchParams({
          apikey: apiKey,
          i: imdbID,
          plot: "full",
        });

        const response = await fetch(
          `https://www.omdbapi.com/?${params.toString()}`,
        );
        const data = await response.json();
        if (data.Response === "True") {
          setDetailData(data);
        } else {
          console.error("OMDb Error:", data.Error);
        }
      } catch (error) {
        console.error("Failed to fetch movie details:", error);
      } finally {
        setIsLoading(false);
      }
    }, 600);

    return () => clearTimeout(timer);
  }, [imdbID]);


  if (isLoading) {
    return (
      <main className={styles.container}>
        <div className={`${styles.skeleton} ${styles["skeleton-back"]}`} />

        <div className={styles["image-title"]}>
          <div className={`${styles.skeleton} ${styles["skeleton-title"]}`} />
        </div>

        <div className={styles.content}>
          <div className={styles.controls}>
            <div className={`${styles.skeleton} ${styles["skeleton-btn"]}`} />
            <div className={`${styles.skeleton} ${styles["skeleton-btn"]}`} />
            <div className={`${styles.skeleton} ${styles["skeleton-circle"]}`} />
            <div className={`${styles.skeleton} ${styles["skeleton-circle"]}`} />
          </div>

          <div className={`${styles.skeleton} ${styles["skeleton-subtitle"]}`} />

          <div className={styles.description}>
            <div className={`${styles.skeleton} ${styles["skeleton-line"]}`} />
            <div className={`${styles.skeleton} ${styles["skeleton-line"]}`} />
            <div
              className={`${styles.skeleton} ${styles["skeleton-line-short"]}`}
            />
          </div>
        </div>
      </main>
    );
  }

  if (!detailData) {
    return (
      <main className={styles.container}>
        <p>Movie details not found.</p>
      </main>
    );
  }

  return (
    <main className={styles.container}>
      <button type="button" onClick={() => navigate(-1)}>
        <FontAwesomeIcon
          icon={faArrowLeft}
          className={styles["fa-arrow-left"]}
        />
        BACK
      </button>

      <div className={styles.background}>
        {detailData?.Poster && detailData.Poster !== "N/A" && (
          <img src={detailData.Poster} alt={detailData.Title} />
        )}
      </div>

      <div className={styles["image-title"]}>
        <h1>{detailData?.Title}</h1>
      </div>

      <div className={styles.content}>
        <div className={styles.controls}>
          <button type="button" className={styles.player}>
            <img src="/assets/play-icon-black.png" alt="" />
            <span>Play</span>
          </button>

          <button type="button" className={styles.trailer}>
            <img src="/assets/play-icon-white.png" alt="" />
            <span>Trailer</span>
          </button>

          <div className={styles["add-list"]}>
            <span />
            <span />
          </div>

          <div className={styles["group-watch"]}>
            <div>
              <img src="/assets/group-icon.png" alt="" />
            </div>
          </div>
        </div>

        <div className={styles["sub-title"]}>
          {detailData?.Year} &bull;
          {detailData?.Rated} &bull;
          {detailData?.Runtime} &bull;
          {detailData?.Genre}
        </div>
        <div className={styles.description}>{detailData?.Plot}</div>
      </div>
    </main>
  );
};

export default Details;
