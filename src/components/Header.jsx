// מייבא React
import React from 'react';
// מייבא Link בשביל לדעת איפה אנחנו נמצאים
import { Link, useLocation } from "react-router-dom";

export default function Header() {//פונקציית header
  const { pathname } = useLocation();// מחזיר כתובתנוכחית של הדף

  let homeClass = "nav-btn"; 
  if (pathname === "/") {//אם אנחנו בעמוד הזה עכשיו כלומר אם פעיל
    homeClass += " nav-btn--active"; // אם כן נוסיף
  }

  let aboutClass = "nav-btn"; 
  if (pathname === "/about") {// אם אנחנו בעמוד הזה עכשיו כלומר אם פעיל
    aboutClass += " nav-btn--active"; // אם כן נוסיף
  }

  return (
    // החלק העליון של האתר
    <header style={{ background: 'skyblue', padding: '10px 20px' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        
        {/* לוגו של האתר */}
        <div>
          <span className="sitelogo">VOD Talya</span>
        </div>

        {/* של הכפתורים שמעבירים לדפים */}
        <nav>
          <ul style={{
            display: 'flex',
            listStyle: 'none', // בלי נקודות
            margin: 0,
            padding: 0,
            gap: '10px' // רווחים בין כפתורים
          }}>
            {/* לינקים לדפים */}
            <li>
              <Link to="/" className={homeClass}>
                Home
              </Link>
            </li>

            <li>
              <Link to="/about" className={aboutClass}>
                About
              </Link>
            </li>
          </ul>
        </nav>

      </div>
    </header>
  );
}
