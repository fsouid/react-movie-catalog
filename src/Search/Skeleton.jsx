import React, { useState } from "react";
import styles from "./Search.module.css";

const PLACEHOLDER_IMG = "/assets/placeholder.png";

const MoviePoster = ({ poster, title }) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgSrc, setImgSrc] = useState(
    poster && poster !== "N/A" ? poster : PLACEHOLDER_IMG
  );

  const handleImageError = () => {
    if (imgSrc !== PLACEHOLDER_IMG) {
      setImgSrc(PLACEHOLDER_IMG);
    }
    setImgLoaded(true);
  };

  return (
    <>
      {!imgLoaded && <div className={styles.skeleton} />}
      <img
        className={`${styles["movie__img"]} ${
          imgLoaded ? styles.loaded : styles.hidden
        }`}
        src={imgSrc}
        alt={`${title} poster`}
        onLoad={() => setImgLoaded(true)}
        onError={handleImageError}
      />
    </>
  );
};

export default MoviePoster;