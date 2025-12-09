import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import reportWebVitals from "./reportWebVitals";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.css";
import "react-toastify/ReactToastify.css";
import Root from "./Root";
import DogsListPage from "./DogsListPage";
import DogDetailsPage from "./DogDetailsPage";
import AddDogPage from "./AddDogPage";
import EditDogPage from "./EditDogPage";
import NeedVetPage from "./NeedVetPage";
import FavoritesPage from "./FavoritesPage";

const root = ReactDOM.createRoot(document.getElementById("root"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path: "/",
        element: <DogsListPage />,
        loader() {
          return fetch("/dogs?_expand=breed").then((response) => {
            return response.json();
          });
        },
      },
      {
        path: "/:dogName",
        element: <DogDetailsPage />,
        loader(routeInfo) {
          const dogName = routeInfo.params.dogName;

          return fetch(`/dogs?_expand=breed&_embed=vaccinations`)
            .then((response) => response.json())
            .then((dogs) => {
              const foundDog = dogs.find(
                (dog) => dog.name.toLowerCase() === dogName.toLowerCase()
              );

              if (foundDog && foundDog.vaccinations) {
                const vaccinePromises = foundDog.vaccinations.map(
                  (vaccination) => {
                    return fetch(`/vaccines/${vaccination.vaccineId}`)
                      .then((response) => response.json())
                      .then((vaccine) => {
                        vaccination.vaccineName = vaccine.name;
                        return vaccination;
                      });
                  }
                );

                return Promise.all(vaccinePromises).then(() => {
                  return [foundDog];
                });
              }

              return [foundDog || null];
            });
        },
      },
      {
        path: "/dogs/new",
        element: <AddDogPage />,
      },
      {
        path: "/:dogName/edit",
        element: <EditDogPage />,
        loader(routeInfo) {
          const dogName = routeInfo.params.dogName;

          return fetch(`/dogs?_expand=breed&_embed=vaccinations`)
            .then((response) => response.json())
            .then((dogs) => {
              const foundDog = dogs.find(
                (dog) => dog.name.toLowerCase() === dogName.toLowerCase()
              );
              return foundDog || null;
            });
        },
      },
      {
        path: "/need-vet",
        element: <NeedVetPage />,
        loader() {
          return fetch("/dogs?_expand=breed")
            .then((response) => response.json())
            .then((dogsData) => {
              const oneYearAgo = new Date();
              oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

              const dogsNeedingVet = dogsData.filter((dog) => {
                const lastVetDate = new Date(dog.lastVetVisit);
                return lastVetDate < oneYearAgo;
              });

              return dogsNeedingVet;
            });
        },
      },
      {
        path: "/favorites",
        element: <FavoritesPage />,
        loader() {
          return fetch("/favorites")
            .then((response) => response.json())
            .then((favorites) => {
              const dogPromises = favorites.map((favorite) => {
                return fetch(`/dogs/${favorite.dogId}?_expand=breed`)
                  .then((response) => response.json())
                  .then((dog) => {
                    return {
                      ...favorite,
                      dog: dog,
                    };
                  });
              });
              return Promise.all(dogPromises);
            });
        },
      },
    ],
  },
]);

root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
