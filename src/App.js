import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home/Home";
import Search from "./Search/Search";
import Details from "./Details/Details"
import './App.css'


function App() {
  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
      >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/details/:imdbID" element={<Details />} />
      </Routes>
    </Router>
  );
}

export default App;