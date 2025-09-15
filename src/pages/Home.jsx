import React, { useEffect, useState } from 'react';
import MovieItem from '../components/MovieItem';


const API = 'https://www.omdbapi.com/';//הכתובת שעופר נתן
const KEY = '5a292f28';//המפתח
const word = 'black'; // דוגמאות לסרטים כשנכנסים לעמוד

function uniqByImdbID(movies) {
  let seen = new Set();        // שמירת סרטים שכבר ראינו
  let result = [];             //הסרטים בלי כפילויות

  if (!movies) {               // אם לא קיבלנו כלום
    return [];                 // מחזירים מערך ריק
  }

  for (let i = 0; i < movies.length; i++) {
    let movie = movies[i];     //  שמירה של הסרט הנוכחי 

    if (!movie.imdbID) {
      continue;                //   אם אין לו מדלגיםimdbID 
    }

    if (seen.has(movie.imdbID)) {
      continue;                // אם כבר ראינו את ה-id מדלגים
    }

    seen.add(movie.imdbID);    // מוסיפים לסט שזה הסרטים שראינו כבר
    result.push(movie);        // שמים את הסרט ברשימת התוצאה
  }

  return result;               // מחזירים את הרשימה החדשה
}


export default function Home() {
  // term  מה שהמשתמש כותב בשדה החיפוש
  const [term, setTerm] = useState('');//הטקסט שהמשתמש הקליד בתחיל בריק
  // list = התוצאות שמקבלים מה-API
  const [list, setList] = useState([]);//המערך מתחיל בריק
  // status = מצב מסך loading , empty , error
  const [status, setState] = useState('idle');//"מתחיל ב"מנוחה
  // isDefault =  משהו שמסמן האם אנחנו מציגים את הדוגמאות הראשוניות 
  const [isDefault, setShowExamples] = useState(false);//מתחיל בלא נכון

  // קריאת חיפוש ל-OMDb (s=)
  async function fetchSearch(q) {
    setState('loading'); // בזמן שמחפשים מציג loading
    try {
      const req = await fetch(`${API}?apikey=${KEY}&s=${encodeURIComponent(q)}`);//שולח בקשה
      const jso = await req.json();//ממיר את התשובה לjson 

      if (jso.Response === 'True') {//אם התשובה חיובית
        const clean = uniqByImdbID(jso.Search); // מנקה כפילויות
        setList(clean);
        setState(clean.length ? 'idle' : 'empty');//בודק האם האם ריק או במצב מנוחה
      } else {
        setList([]);//שם מערך ריק
        setState('empty'); // מציג למשתמש שאין תוצאות
      }
    } catch {
      // במקרה של תקלה ברשת
      setList([]);//מערך ריק
      setState('error');//מציג למשתמש שגיאה
    }
  }

  // שליחה של טופס החיפוש 
  async function onSearch(e) {
    e?.preventDefault();//עוצר ריענון דף
    if (!term.trim()) return; // לא מחפש אם השדה ריק
    setShowExamples(false);      //לא מראים יותר את הדוגמאות של הסרטים 
    await fetchSearch(term.trim());//קריאה לפונקציית החיפוש
  }

  // בכניסה ראשונה לעמוד זה טוען דוגמאות של סרטים 
  useEffect(() => {
  async function loadExamples() {
    setShowExamples(true);//משנה למצב  של דוגמאות סרטים
    await fetchSearch(word);//מכניסים את המילה 
  }
  loadExamples();
}, []);


  return (
    <div className="homeWrap">
      <h2 className="homeTitle"> VOD Talya</h2>

      {/* טופס חיפוש  */}
      <form className="searchForm" onSubmit={onSearch}>
        <input
          className="inputText"
          placeholder="חפשי סרט (למשל: friend)"//מה יוצג למשתמשים
          value={term}
          onChange={(e) => setTerm(e.target.value)}//שמירת הטקסט
        />
        {/* כפתור החיפוש*/}
        <button className="myButton">Search</button>
      </form>

      {/*  המצבים של הסטטוס כלומר של המסך*/}
      {status === 'loading' && <h3 className="statusText">Loading...</h3>}
      {status === 'error'   && <p  className="statusError">Error!! Try again.</p>}
      {status === 'empty'   && <p  className="statusEmpty">No results.</p>}

      {/* אם זה כו מצב הדוגמאות הראשוניות אז מציגים הערה קטנה */}
      {isDefault && status === 'idle' && (
        <p className="default">Example (“{word}”)</p>
      )}
      {/* איזור הסרטים כלומר מסדר כל כרטיס (סרט)*/}
      <div className="moviesArea">
        {list.map((m, idx) => (
          <MovieItem key={`${m.imdbID}-${idx}`} item={m} />
        ))}
      </div>
    </div>
  );
}
