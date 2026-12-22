import Moviecards from "../components/moviecards";
import { usefavorites } from "../context/favcontext";
export function Fav(){
    const {fav,isfav,addToFav,removeFromFav}=usefavorites();
    return(
        <>
            <div className="home-header">
                <div>
                    <h1 className="page-title">Your Favorites</h1>
                    <p className="page-subtitle">Movies you have saved to your wishlist.</p>
                </div>
            </div>
            <div className="movies-grid favorites-grid">        
            {fav.map((movie)=>(<Moviecards
                                key={movie.id}
                                movie={movie}
                                title={movie.title}
                                ppath={movie.poster_path}
                            ></Moviecards>))}
            </div>
        </>
    );
}