import { useState, useEffect } from "react";
import { useLoaderData, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function EditDogPage() {
  const dog = useLoaderData();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = `Edit ${dog.name}`;
  }, [dog.name]);

  const [lastVetVisit, setLastVetVisit] = useState(dog.lastVetVisit);
  const [description, setDescription] = useState(dog.description);
  const [medications, setMedications] = useState(dog.medications || "");

  let initialDhpp = false;
  let initialRabies = false;
  let initialBortadella = false;
  let initialLeptospirosis = false;
  let initialLymeDisease = false;

  if (dog.vaccinations) {
    dog.vaccinations.forEach((vaccination) => {
      if (vaccination.vaccineId === "0") initialDhpp = true;
      if (vaccination.vaccineId === "1") initialRabies = true;
      if (vaccination.vaccineId === "2") initialBortadella = true;
      if (vaccination.vaccineId === "3") initialLeptospirosis = true;
      if (vaccination.vaccineId === "4") initialLymeDisease = true;
    });
  }

  const [dhpp, setDhpp] = useState(initialDhpp);
  const [rabies, setRabies] = useState(initialRabies);
  const [bortadella, setBortadella] = useState(initialBortadella);
  const [leptospirosis, setLeptospirosis] = useState(initialLeptospirosis);
  const [lymeDisease, setLymeDisease] = useState(initialLymeDisease);

  return (
    <div>
      <h1>Edit {dog.name}</h1>

      <form
        onSubmit={(event) => {
          event.preventDefault();

          fetch(`/dogs/${dog.id}`, {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              lastVetVisit: lastVetVisit,
              description: description,
              medications: medications,
            }),
          })
            .then((response) => response.json())
            .then(() => {
              if (dog.vaccinations && dog.vaccinations.length > 0) {
                dog.vaccinations.forEach((vaccination) => {
                  fetch(`/vaccinations/${vaccination.id}`, {
                    method: "DELETE",
                  });
                });
              }
            })
            .then(() => {
              if (dhpp) {
                fetch("/vaccinations", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                    dogId: dog.id,
                    vaccineId: "0",
                  }),
                });
              }
              if (rabies) {
                fetch("/vaccinations", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                    dogId: dog.id,
                    vaccineId: "1",
                  }),
                });
              }
              if (bortadella) {
                fetch("/vaccinations", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                    dogId: dog.id,
                    vaccineId: "2",
                  }),
                });
              }
              if (leptospirosis) {
                fetch("/vaccinations", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                    dogId: dog.id,
                    vaccineId: "3",
                  }),
                });
              }
              if (lymeDisease) {
                fetch("/vaccinations", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                    dogId: dog.id,
                    vaccineId: "4",
                  }),
                });
              }
              navigate(`/${dog.name.toLowerCase()}`);
              toast.success("Updated dog info");
            });
        }}
      >
        <div className="mb-3">
          <label htmlFor="lastVetVisit" className="form-label">
            Last Vet Visit
          </label>
          <input
            type="date"
            className="form-control"
            id="lastVetVisit"
            value={lastVetVisit}
            onChange={(event) => {
              setLastVetVisit(event.target.value);
            }}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="description" className="form-label">
            Description
          </label>
          <textarea
            className="form-control"
            id="description"
            rows="3"
            value={description}
            onChange={(event) => {
              setDescription(event.target.value);
            }}
            required
          />
        </div>

        <div className="mb-3">
          <p>Vaccinations</p>
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              id="dhpp"
              checked={dhpp}
              onChange={(event) => {
                setDhpp(event.target.checked);
              }}
            />
            <label className="form-check-label" htmlFor="dhpp">
              DHPP
            </label>
          </div>
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              id="rabies"
              checked={rabies}
              onChange={(event) => {
                setRabies(event.target.checked);
              }}
            />
            <label className="form-check-label" htmlFor="rabies">
              Rabies
            </label>
          </div>
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              id="bortadella"
              checked={bortadella}
              onChange={(event) => {
                setBortadella(event.target.checked);
              }}
            />
            <label className="form-check-label" htmlFor="bortadella">
              Bortadella
            </label>
          </div>
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              id="leptospirosis"
              checked={leptospirosis}
              onChange={(event) => {
                setLeptospirosis(event.target.checked);
              }}
            />
            <label className="form-check-label" htmlFor="leptospirosis">
              Leptospirosis
            </label>
          </div>
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              id="lymeDisease"
              checked={lymeDisease}
              onChange={(event) => {
                setLymeDisease(event.target.checked);
              }}
            />
            <label className="form-check-label" htmlFor="lymeDisease">
              Lyme Disease
            </label>
          </div>
        </div>

        <div className="mb-3">
          <label htmlFor="medications" className="form-label">
            Medications
          </label>
          <textarea
            className="form-control"
            id="medications"
            rows="3"
            value={medications}
            onChange={(event) => {
              setMedications(event.target.value);
            }}
          />
        </div>

        <div className="mb-3">
          <button type="submit" className="btn btn-primary">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
