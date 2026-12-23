import { useContext, createContext, useState, useEffect } from "react";
const FavContext = createContext();
const fkey = "favorites";
export const FavProvider = ({children }) => {
    const [fav, setfav] = useState(() => {
        const stored = localStorage.getItem(fkey);
        return stored ? JSON.parse(stored) : [];
    });
    useEffect(() => {
        localStorage.setItem(fkey, JSON.stringify(fav));
    }, [fav])
    function isfav(mid) {
        return fav.some((m) => m.id === mid);
    }
    function addToFav(movie) {
        setfav((prev) => {
            if (prev.some((m) => m.id === movie.id)) return prev;
            return [...prev, movie];
        });
    }


    function removeFromFav(movieId) {
        setfav((prev) => prev.filter((m) => m.id !== movieId));
    }
    return (
        <FavContext.Provider value={{ fav, isfav, addToFav, removeFromFav }}>
            {children}
        </FavContext.Provider>
    );
}
export function usefavorites() {
    return useContext(FavContext);
}
