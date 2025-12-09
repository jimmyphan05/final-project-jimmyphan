import { useLoaderData, Link } from "react-router-dom";
import { useEffect } from "react";
import DogCard from "./DogCard";

export default function DogsListPage() {
  const dogs = useLoaderData();

  useEffect(() => {
    document.title = "My Dogs";
  }, []);

  return (
    <div>
      <div className="dog-list-page">
        <h1>My Dogs</h1>
        <Link to="/dogs/new" className="btn btn-primary">
          Add New Dog
        </Link>
      </div>

      <div className="row">
        {dogs.map((dog) => {
          return (
            <div key={dog.id} className="col-md-4">
              <DogCard dog={dog} breed={dog.breed} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
