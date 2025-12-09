import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function AddDogPage() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Add New Dog";
  }, []);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [breedId, setBreedId] = useState("");
  const [dateTakenIn, setDateTakenIn] = useState("");
  const [lastVetVisit, setLastVetVisit] = useState("");
  const [description, setDescription] = useState("");
  const [medications, setMedications] = useState("");
  const [dhpp, setDhpp] = useState(false);
  const [rabies, setRabies] = useState(false);
  const [bortadella, setBortadella] = useState(false);
  const [leptospirosis, setLeptospirosis] = useState(false);
  const [lymeDisease, setLymeDisease] = useState(false);

  const [nameError, setNameError] = useState("");
  const [ageError, setAgeError] = useState("");
  const [genderError, setGenderError] = useState("");
  const [breedError, setBreedError] = useState("");
  const [dateTakenInError, setDateTakenInError] = useState("");
  const [lastVetVisitError, setLastVetVisitError] = useState("");

  return (
    <div>
      <h1>Add New Dog</h1>

      <form
        onSubmit={(event) => {
          event.preventDefault();

          setNameError("");
          setAgeError("");
          setGenderError("");
          setBreedError("");
          setDateTakenInError("");
          setLastVetVisitError("");

          let isValid = true;

          if (name === "") {
            setNameError("Name is required");
            isValid = false;
          }

          if (age === "") {
            setAgeError("Age is required");
            isValid = false;
          }

          if (gender === "") {
            setGenderError("Gender is required");
            isValid = false;
          }

          if (breedId === "") {
            setBreedError("Breed is required");
            isValid = false;
          }

          if (dateTakenIn === "") {
            setDateTakenInError("Date taken in is required");
            isValid = false;
          }

          if (lastVetVisit === "") {
            setLastVetVisitError("Last vet visit is required");
            isValid = false;
          }

          if (!isValid) {
            return;
          }

          fetch("/dogs", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              name: name,
              age: age,
              gender: gender,
              breedId: breedId,
              dateTakenIn: dateTakenIn,
              lastVetVisit: lastVetVisit,
              description: description,
              medications: medications,
            }),
          })
            .then((response) => response.json())
            .then((newDog) => {
              if (dhpp) {
                fetch("/vaccinations", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                    dogId: newDog.id,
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
                    dogId: newDog.id,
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
                    dogId: newDog.id,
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
                    dogId: newDog.id,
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
                    dogId: newDog.id,
                    vaccineId: "4",
                  }),
                });
              }

              navigate("/");
              toast.success("Added new dog!");
            });
        }}
      >
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Name
          </label>
          <input
            type="text"
            className="form-control"
            id="name"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
            }}
          />
          {nameError && <div style={{ color: "red" }}>{nameError}</div>}
        </div>

        <div className="mb-3">
          <label htmlFor="age" className="form-label">
            Age
          </label>
          <input
            type="text"
            className="form-control"
            id="age"
            value={age}
            onChange={(event) => {
              setAge(event.target.value);
            }}
          />
          {ageError && <div style={{ color: "red" }}>{ageError}</div>}
        </div>

        <div className="mb-3">
          <p>Gender</p>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="gender"
              id="male"
              checked={gender === "Male"}
              onChange={() => {
                setGender("Male");
              }}
            />
            <label className="form-check-label" htmlFor="male">
              Male
            </label>
          </div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="gender"
              id="female"
              checked={gender === "Female"}
              onChange={() => {
                setGender("Female");
              }}
            />
            <label className="form-check-label" htmlFor="female">
              Female
            </label>
          </div>
          {genderError && <div style={{ color: "red" }}>{genderError}</div>}
        </div>

        <div className="mb-3">
          <label htmlFor="breed" className="form-label">
            Breed
          </label>
          <select
            className="form-select"
            id="breed"
            value={breedId}
            onChange={(event) => {
              setBreedId(event.target.value);
            }}
          >
            <option value="">Select Breed</option>
            <option value="0">Dalmatian</option>
            <option value="1">German Shepherd</option>
            <option value="2">Golden Retriever</option>
            <option value="3">Labrador Retriever</option>
            <option value="4">Beagle</option>
            <option value="5">Poodle</option>
          </select>
          {breedError && <div style={{ color: "red" }}>{breedError}</div>}
        </div>

        <div className="mb-3">
          <label htmlFor="dateTakenIn" className="form-label">
            Date Taken In
          </label>
          <input
            type="date"
            className="form-control"
            id="dateTakenIn"
            value={dateTakenIn}
            onChange={(event) => {
              setDateTakenIn(event.target.value);
            }}
          />
          {dateTakenInError && (
            <div style={{ color: "red" }}>{dateTakenInError}</div>
          )}
        </div>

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
          />
          {lastVetVisitError && (
            <div style={{ color: "red" }}>{lastVetVisitError}</div>
          )}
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
            Add Dog
          </button>
          <button
            type="button"
            className="btn btn-secondary ms-2"
            onClick={() => {
              setName("");
              setAge("");
              setGender("");
              setBreedId("");
              setDateTakenIn("");
              setLastVetVisit("");
              setDescription("");
              setMedications("");
              setDhpp(false);
              setRabies(false);
              setBortadella(false);
              setLeptospirosis(false);
              setLymeDisease(false);
            }}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
