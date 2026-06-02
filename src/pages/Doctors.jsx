import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export function Doctors() {
    const Doctor_URL = "http://localhost:8081/api/doctors";
    const [doctors, setDoctor] = useState([]);
    const [name, setName] = useState("");
    const [specialization, setSpecialization] = useState("");
    const [email, setEmail] = useState("");
    const [editId, setEditId] = useState(null);
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const fetchDoctor = async () => {

      try {

        const response = await axios.get(
          Doctor_URL,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setDoctor(response.data);

      } catch(error) {

        console.log(error);

        alert("Cannot Fetch Doctors");
      }
    };
  
  useEffect(() => {
    fetchDoctor();
  }, []);

  const resetForm = () => {
    setName("");
    setEmail("");
    setSpecialization("");
    setEditId(null);
  };

  const saveDoctor = async (e) => {
    e.preventDefault();

    if (!name || !email || !specialization) {
      alert("All fields required");
      return;
    }

    const doctor = {
      name,
      specialization,
      email: email,
    };

    if (editId == null) {
      await axios.post(`${Doctor_URL}/add`, doctor,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
    } else {
      await axios.put(`${Doctor_URL}/edit/${editId}`, doctor,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
    }

    // To fetch data
    fetchDoctor();

    // To empty inputs
    resetForm();
  };

  const editEvent = (doctor) => {
    setEditId(doctor.id);
    setName(doctor.name);
    setSpecialization(doctor.specialization);
    setEmail(doctor.email);
  };

  const deleteEvent = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete?"
    );

    if (!confirmDelete) return;

    console.log(await axios.delete(`${Doctor_URL}/delete/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    ));
    fetchDoctor();
  };

  const logout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("role");

    navigate("/");
  };

    return (

        <div className="container mt-5">

      <div className="card shadow p-4">

        <h1 className="text-center text-primary mb-4">
          Doctor Management
        </h1>

        <form onSubmit={saveDoctor}>

          <div className="mb-3">
            <label className="form-label">
              Name
            </label>

            <input
              type="text"
              className="form-control"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              specialization
            </label>

            <input
              type="text"
              className="form-control"
              placeholder="Enter specialization"
              value={specialization}
              onChange={(e) => setSpecialization(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Email
            </label>

            <input
              type="email"
              className="form-control"
              placeholder="Enter Age"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button
            className="btn btn-primary me-2"
            type="submit"
          >
            {editId == null
              ? "Add Doctor"
              : "Update Doctor"}
          </button>

          <button
              className="btn btn-danger me-2"
              onClick={logout}
          >
              Logout
          </button>

          {editId !== null && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={resetForm}
            >
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="card mt-4 shadow p-4">

        <h2 className="mb-3 text-success">
          Doctors List
        </h2>

        <table className="table table-striped table-hover">

          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Specialization</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {doctors.map((doctor) => (
              <tr key={doctor.id}>
                <td>{doctor.name}</td>
                <td>{doctor.specialization}</td>
                <td>{doctor.email}</td>

                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() =>
                      editEvent(doctor)
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() =>
                      deleteEvent(doctor.id)
                    }
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}