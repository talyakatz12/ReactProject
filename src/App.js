import {BrowserRouter,Routes,Route} from "react-router-dom"
import './App.css';
import Header from "./components/Header";
import Home from "./pages/Home";
import About from "./pages/About";
import Page404 from "./pages/Page404";
import MovieInfo from "./pages/MovieInfo";
import Footer from "./components/Footer";


function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/info/:imdbID" element={<MovieInfo />} />
        <Route path="/*" element={<Page404 />} />
      </Routes>
      <Footer /> 
    </BrowserRouter>
  );
}

export default App;

// npm run build - לייצר אפליקציה שעובדת
// שאפשר לעלות לשרת בענן כגון ניטליפי