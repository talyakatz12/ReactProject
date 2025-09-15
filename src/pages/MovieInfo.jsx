import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const API = 'https://www.omdbapi.com/';//הקישור
const KEYS = ['5a292f28', '90781f94'];//המפתח

export default function MovieInfo() {
  const { imdbID } = useParams();  //מציב במשתנה את הID
  const [data, setData] = useState(null);//מתחיל בריק וכשנכנסים נתונים שומר במשתנה את כל הנתונים של הסרט
  const [state, setState] = useState('loading'); //סטטוס-מתחיל בטוען
  const [apiError, setApiError] = useState('');//מתחיל בריק ואם יש שגיאה במציב במשתנה

  useEffect(() => {
    (async () => {
      try {
        let success = false;//משתנה עזר לבדיקה האם הגיעה תשובה או לא
        setApiError('');//איפוס הודעת שגיאה
        for (const KEY of KEYS) {//לולאה שעוברת על המתפחות
          const url = `${API}?apikey=${KEY}&i=${encodeURIComponent(imdbID)}`;// בניית הכתובת המפתח שנבדק +המזהה של הסרטAPI
          const res = await fetch(url);// השליחת בקשה עם שימוש בפונקציה שגורמת לקוד לחכות לתשובה 
          const json = await res.json();//המרה לגייסון
          console.log('MovieInfo fetch:', url, json); //  מדפיסים כדי לראות בקונסול מה חוזר
          if (json.Response === 'True') {//אם החזיר תשובה תקינה
            setData(json);//שומרים את הנתונים
            setState('ready');//ומעדכנים את הסטטוס למוכן
            success = true;//מעדכנים במשתנה עזר שזה עבד
            break;
          } else {
            setApiError(json.Error || 'Unknown error');//אם לא הצליח שומרים את ההודעת שגיאה
          }
        }
        if (!success) setState('error');//אם בסוף הלולאה אין מפתח שעבד אז מעדכנים את המשתנה ששומר את השגיאה
      } catch (e) {
        console.log(e);//הדפסת השגיאה בקונסול
        setApiError('שגיאת תקשורת');//מעדכנים במשתנה הודעה מתאימה
        setState('error');//מעדכנים את הסטטוס למצב שגיאה
      }
    })();
  }, [imdbID]);

return (
  <div className='container text-center col-lg-6'>
    {/* מצב טעינה */}
    {state === 'loading' && (
      <h2 className="text-danger text-center">Loading...</h2>
    )}

   {/* מצב שגיאה */}
    {state === 'error' && (
      <div className="text-center text-danger">
        <h3>Couldnt load the movie</h3>
        {apiError && <p>{apiError}</p>}
        <Link to="/" className="button">Back</Link>
      </div>
    )}

    {/* מצב מוכן */}
{state === 'ready' && data && (
  <div className="moviePage">
    <div className="movieBox">
      <img
        src={data.Poster && data.Poster !== 'N/A' ? data.Poster : '/no-image.png'}
        alt={data.Title}
        className="movieImg"
      />
      <h2 className="movieTitle">{data.Title}</h2>
      <ul className="movieInfoList">
        <li><strong>Release Year:</strong> {data.Year}</li>
        <li><strong>Runtime:</strong> {data.Runtime}</li>
        <li><strong>Genre:</strong> {data.Genre}</li>
        <li><strong>Rating:</strong> {data.imdbRating}</li>
      </ul>
      <p className="moviePlot">{data.Plot}</p>
      <Link to="/" className="myButton">Back to home</Link>
    </div>
  </div>
)}

  </div>
);

}
