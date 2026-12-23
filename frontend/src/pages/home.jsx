import { useRef, useState } from "react";
import Moviecards from "../components/moviecards";
import { Link } from "react-router-dom";
import { Search, Popular } from "../services/api";

export default function Home() {
    const [something, setsomething] = useState("");
    const [movies, setMovies] = useState([]);
    const [popularmovies, setPopularmovies] = useState([]);
    const [error, setError] = useState("");
    const someref = useRef(null);

    function change() {
        setsomething(someref.current.value);
    }
    async function handlesearch() {
        setError("");
        const query = something.trim();
        if (!query) return setError("no movies");
        try {
            
            const res = await Search(query);
            setMovies(res);

        }
        catch (err) {
            setError(err.message);
        }

    }
    async function popular() {
        try {
            const res = await Popular();
            setMovies(res);
            return true;
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <>
            <div className="home-header">
                <div>
                    <h1 className="page-title">Discover Movies</h1>
                    <p className="page-subtitle">Search by title or browse what is popular right now.</p>
                </div>
                <Link to="/fav" className="quick-fav-link">View Favorites →</Link>
            </div>

            <div className="search-bar">
                <input
                    className="search-input"
                    type="text"
                    ref={someref}
                    name="textinput"
                    placeholder="Search for a movie..."
                    onChange={change}
                />
                <span className="query-preview">{something}</span>
                <button
                    className="btn btn-primary"
                    onClick={handlesearch}
                >Search</button>
                <button
                    className="btn btn-secondary"
                    onClick={popular}
                >Get Popular</button>
            </div>
            <div
                style={{
                    backgroundColor: "white"
                }
                }>
                {error && <p style={{ color: "var(--accent)", margin: 0 }}>{error}</p>}
            </div>
            <div className="movies-grid">
                {movies.map((movie) => (<Moviecards
                    key={movie.id}
                    movie={movie}
                    title={movie.title}
                    ppath={movie.poster_path}
                ></Moviecards>))}

            </div>
        </>
    );
}