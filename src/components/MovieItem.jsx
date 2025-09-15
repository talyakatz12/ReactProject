import React from "react";
import { Link } from "react-router-dom";

export default function MovieItem({ item }) {//פונקציית מאפייני הסרט
  const { Title, Year, Poster, imdbID } = item ;//שולפת מהאובייקט את המאפייניפ
 //  משתנה עזר לתמונה
  let img;

  //  בדיקה האם יש ערך במשתנה ואם הוא שונה מN/A כלומר התמונה זמינה
  if (Poster && Poster !== "N/A") {
    img = Poster; // מציבין במשתנה הזמני
  } else {
    img = "/no-image.png"; // אחרת נשים תמונת ברירת מחדל
  }
  return (
    <div className="movieCard">
      <div className="imgpo">
        <img
          src={img}
          alt={Title}
          className="poster"
          onError={(e) => { e.currentTarget.src = "/no-image.png"; }}
        />
      </div>

      <div className="info">
        <h4 className="title" title={Title}>{Title}</h4>
        <div className="movieYear">Year: {Year}</div>
        <Link to={`/info/${imdbID}`} className="myButton">More info</Link>
      </div>
    </div>
  );
}
