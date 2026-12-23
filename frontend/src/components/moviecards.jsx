import { useState } from "react"
import { usefavorites } from "../context/favcontext";

export default function Moviecards({ movie,title, Date,ppath }) {
    const {fav,isfav,addToFav,removeFromFav}=usefavorites()
    const favrorite= isfav(movie.id);
    function change() {
            if(!favrorite){
                addToFav(movie);

            }
            else{
                removeFromFav(movie.id)
            }
    }

    return (
        <div className="Movie-cards">
            <div
                className="Movie-poster"
                style={
                    ppath
                        ? { backgroundImage: `url(https://image.tmdb.org/t/p/w500${ppath})` }
                        : undefined
                }
            >
                <div className="Movie-overlay">
                    <button className="fav-btn" onClick={change}>{favrorite? "❤️":"🤍"}</button>
                </div>
            </div>

            <div className="tittle">
                <h1 className="movie-title">{title}</h1>
                <p className="movie-date">{Date}</p>
            </div>
        </div>
    );
}
