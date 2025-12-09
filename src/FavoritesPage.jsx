import { useLoaderData } from "react-router-dom";
import { useEffect } from "react";
import DogCard from "./DogCard";

export default function FavoritesPage() {
  const favoriteDogs = useLoaderData();

  useEffect(() => {
    document.title = "Favorite Dogs";
  }, []);

  const formatDateTime = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div>
      <h1>Favorites</h1>

      {favoriteDogs.length === 0 ? (
        <p>No favorite dogs yet!</p>
      ) : (
        <div className="row">
          {favoriteDogs.map((favorite) => {
            if (!favorite.dog) return null;
            return (
              <div key={favorite.id} className="col-md-4">
                <DogCard
                  dog={favorite.dog}
                  breed={favorite.dog.breed}
                />
                <p className="text-muted" style={{ fontSize: "0.9rem", marginTop: "-0.5rem" }}>
                  Favorited: {formatDateTime(favorite.dateAdded)}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
