import { useLoaderData, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";

export default function DogDetailsPage() {
  const dogs = useLoaderData();
  const dog = dogs[0];

  useEffect(() => {
    document.title = `${dog.name} - Details`;
  }, [dog.name]);

  const [isFavorited, setIsFavorited] = useState(false);
  const [favoriteId, setFavoriteId] = useState(null);
  const [loaded, setLoaded] = useState(false);

  if (!loaded) {
    fetch("/favorites")
      .then((response) => response.json())
      .then((favorites) => {
        const favorite = favorites.find((f) => f.dogId === dog.id);
        if (favorite) {
          setIsFavorited(true);
          setFavoriteId(favorite.id);
        }
        setLoaded(true);
      });
  }

  const handleFavoriteClick = () => {
    if (isFavorited) {
      fetch(`/favorites/${favoriteId}`, {
        method: "DELETE",
      }).then(() => {
        setIsFavorited(false);
        setFavoriteId(null);
        toast.success("Removed dog from favorites");
      });
    } else {
      const now = new Date();
      fetch("/favorites", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          dogId: dog.id,
          dateAdded: now.toISOString(),
        }),
      })
        .then((response) => response.json())
        .then((newFavorite) => {
          setIsFavorited(true);
          setFavoriteId(newFavorite.id);
          toast.success("New dog to favorites!");
        });
    }
  };

  return (
    <div className="dog-details-page">
      <h1>{dog.name}</h1>
      <h4>{dog.breed.name}</h4>

      <p>
        <strong>Age:</strong> {dog.age} | <strong>Gender:</strong> {dog.gender}
      </p>
      <p>
        <strong>Date Taken In:</strong> {dog.dateTakenIn}
      </p>
      <p>
        <strong>Last Vet Visit:</strong> {dog.lastVetVisit}
      </p>
      <p>{dog.description}</p>

      <h3>Vaccinations</h3>
      <ul>
        {dog.vaccinations && dog.vaccinations.length > 0 ? (
          dog.vaccinations.map((vaccination) => {
            return <li key={vaccination.id}>{vaccination.vaccineName}</li>;
          })
        ) : (
          <li>No vaccinations recorded</li>
        )}
      </ul>

      <h3>Current Medications</h3>
      <p>{dog.medications ? dog.medications : "No medications"}</p>

      <Link
        to={`/${dog.name.toLowerCase()}/edit`}
        className="btn btn-primary mt-3"
      >
        Edit
      </Link>
      <button
        onClick={handleFavoriteClick}
        className="btn btn-primary mt-3 ms-2"
      >
        {isFavorited ? "Unfavorite" : "Favorite"}
      </button>
    </div>
  );
}
