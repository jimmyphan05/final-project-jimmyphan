import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function DogCard(props) {
  const navigate = useNavigate();

  const handleDeleteClick = () => {
    if (window.confirm(`Are you sure you want to delete ${props.dog.name}?`)) {
      fetch(`/dogs/${props.dog.id}`, {
        method: "DELETE",
      }).then(() => {
        navigate("/");
        toast.success("Dog removed/adopted");
      });
    }
  };

  return (
    <div className="card mb-3">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <h5 className="card-title">{props.dog.name}</h5>
          <button
            onClick={handleDeleteClick}
            className="btn btn-link p-0 text-danger"
            style={{
              fontSize: "1.2rem",
              textDecoration: "none",
            }}
          >
            ✕
          </button>
        </div>
        <h6 className="card-subtitle mb-2 text-muted">{props.breed.name}</h6>
        <p className="card-text">
          Age: {props.dog.age} | Gender: {props.dog.gender}
        </p>
        <Link
          to={`/${props.dog.name.toLowerCase()}`}
          className="btn btn-primary"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
