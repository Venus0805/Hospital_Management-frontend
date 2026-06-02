import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export function Patients() {
    const Patient_URL = "http://localhost:8081/api/patients";
    const [patients, setPatient] = useState([]);
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [disease, setDisease] = useState("");
    const [editId, setEditId] = useState(null);
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const fetchPatient = async () => {

      try {

        const response = await axios.get(
          Patient_URL,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setPatient(response.data);

      } catch(error) {

        console.log(error);

        alert("Cannot Fetch Patients");
      }
    };
  
  useEffect(() => {
    fetchPatient();
  }, []);

  const resetForm = () => {
    setName("");
    setAge("");
    setDisease("");
    setEditId(null);
  };

  const savePatient = async (e) => {
    e.preventDefault();

    if (!name || !age || !disease) {
      alert("All fields required");
      return;
    }

    const patient = {
      name,
      disease,
      age: Number(age),
    };

    if (editId == null) {
      await axios.post(`${Patient_URL}/add`, patient,  {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
    } else {
      await axios.put(`${Patient_URL}/edit/${editId}`, patient,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
    }

    // To fetch data
    fetchPatient();

    // To empty inputs
    resetForm();
  };

  const editEvent = (patient) => {
    setEditId(patient.id);
    setName(patient.name);
    setDisease(patient.disease);
    setAge(patient.age);
  };

  const deleteEvent = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete?"
    );

    if (!confirmDelete) return;

    console.log(await axios.delete(`${Patient_URL}/delete/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    ));
    fetchPatient();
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
          Patient Management
        </h1>

        <form onSubmit={savePatient}>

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
              disease
            </label>

            <input
              type="text"
              className="form-control"
              placeholder="Enter disease"
              value={disease}
              onChange={(e) => setDisease(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Age
            </label>

            <input
              type="number"
              className="form-control"
              placeholder="Enter Age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </div>

          <button
            className="btn btn-primary me-2"
            type="submit"
          >
            {editId == null
              ? "Add Patient"
              : "Update Patient"}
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
          Patients List
        </h2>

        <table className="table table-striped table-hover">

          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Disease</th>
              <th>Age</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {patients.map((patient) => (
              <tr key={patient.id}>
                <td>{patient.name}</td>
                <td>{patient.disease}</td>
                <td>{patient.age}</td>

                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() =>
                      editEvent(patient)
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() =>
                      deleteEvent(patient.id)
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