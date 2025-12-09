import { useLoaderData } from "react-router-dom";
import { useEffect } from "react";
import DogCard from "./DogCard";

export default function NeedVetPage() {
  const dogs = useLoaderData();

  useEffect(() => {
    document.title = "Dogs Needing Vet Visit";
  }, []);

  return (
    <div>
      <h1>Dogs Needing Vet Visit</h1>
      <p>Dogs that haven't seen the vet in over a year</p>

      {dogs.length === 0 ? (
        <p>No dogs need a vet visit at this time!</p>
      ) : (
        <div className="row">
          {dogs.map((dog) => {
            return (
              <div key={dog.id} className="col-md-4">
                <DogCard dog={dog} breed={dog.breed} />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
