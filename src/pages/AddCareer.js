// src/admin/pages/AddCareer.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AddCareer.css";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

const AddCareer = () => {
  const [formData, setFormData] = useState({
    title: "",
    shortDescription: "",
    location: "",
    experience: "",
    workingHours: "",
    salary: "",
    openings: "",
    department: "",
    accommodation: "",
    jobType: "Full-Time",
    descriptionHtml: "",
  });

  const [message, setMessage] = useState("");
  const [jobList, setJobList] = useState([]);

  const token = localStorage.getItem("adminToken");

  // FETCH ALL JOB POSTINGS
  const fetchJobs = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/job-postings`);
      setJobList(res.data);
    } catch (err) {
      console.error("Error fetching job postings:", err);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.shortDescription) {
      alert("Please fill in at least the Job Title and Short Description.");
      return;
    }

    try {
      await axios.post(`${API_BASE_URL}/job-postings`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      setMessage(`Job "${formData.title}" added successfully!`);
      setFormData({
        title: "",
        shortDescription: "",
        location: "",
        experience: "",
        workingHours: "",
        salary: "",
        openings: "",
        department: "",
        accommodation: "",
        jobType: "Full-Time",
        descriptionHtml: "",
      });
      fetchJobs();
    } catch (err) {
      setMessage("Failed to add job posting. Please try again.");
      console.error(err);
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this job posting?")) return;
    try {
      await axios.delete(`${API_BASE_URL}/job-postings/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchJobs();
    } catch (err) {
      console.error("Error deleting job posting:", err);
    }
  };

  return (
    <div className="add-career">
      <h1>Add Job Position</h1>

      {message && <p className="success-message">{message}</p>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Job Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter job title"
            required
          />
        </div>

        <div className="form-group">
          <label>Short Description *</label>
          <input
            type="text"
            name="shortDescription"
            value={formData.shortDescription}
            onChange={handleChange}
            placeholder="Brief one-line summary of the role"
            required
          />
        </div>

        <div className="form-group">
          <label>Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g. Valaiyappatti, Tamil Nadu"
          />
        </div>

        <div className="form-group">
          <label>Experience</label>
          <input
            type="text"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            placeholder="e.g. 0–2 years"
          />
        </div>

        <div className="form-group">
          <label>Working Hours</label>
          <input
            type="text"
            name="workingHours"
            value={formData.workingHours}
            onChange={handleChange}
            placeholder="e.g. 9:30 AM – 6:30 PM"
          />
        </div>

        <div className="form-group">
          <label>Salary</label>
          <input
            type="text"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            placeholder="e.g. Negotiable"
          />
        </div>

        <div className="form-group">
          <label>Openings</label>
          <input
            type="number"
            name="openings"
            value={formData.openings}
            onChange={handleChange}
            placeholder="e.g. 2"
            min="1"
          />
        </div>

        <div className="form-group">
          <label>Department</label>
          <input
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
            placeholder="e.g. Research and Development"
          />
        </div>

        <div className="form-group">
          <label>Accommodation</label>
          <input
            type="text"
            name="accommodation"
            value={formData.accommodation}
            onChange={handleChange}
            placeholder="e.g. Provided by Company"
          />
        </div>

        <div className="form-group">
          <label>Job Type</label>
          <select name="jobType" value={formData.jobType} onChange={handleChange}>
            <option value="Full-Time">Full-Time</option>
            <option value="Part-Time">Part-Time</option>
            <option value="Internship">Internship</option>
            <option value="Contract">Contract</option>
          </select>
        </div>

        <div className="form-group">
          <label>Full Job Description (HTML supported)</label>
          <textarea
            name="descriptionHtml"
            value={formData.descriptionHtml}
            onChange={handleChange}
            placeholder="Enter full job description with responsibilities, skills, etc. (HTML tags supported)"
            rows="10"
          ></textarea>
        </div>

        <button type="submit" className="submit-btn">
          Add Job
        </button>
      </form>

      {/* JOB POSTINGS LIST */}
      <h2 style={{ marginTop: "30px" }}>All Job Postings</h2>
      <div className="job-list">
        {jobList.length === 0 && <p>No job postings added yet.</p>}
        {jobList.map((job) => (
          <div key={job._id} className="job-card">
            <div className="job-info">
              <h3>{job.title}</h3>
              <p>{job.shortDescription}</p>
              <small>
                {job.department} | {job.jobType} | {job.openings} opening(s)
              </small>
            </div>
            <button
              className="delete-btn"
              onClick={() => handleDelete(job._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AddCareer;
