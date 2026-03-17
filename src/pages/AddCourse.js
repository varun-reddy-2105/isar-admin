// src/admin/pages/AddCourse.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AddCourse.css";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;
const FILE_BASE_URL = process.env.REACT_APP_FILE_BASE_URL;

const AddCourse = () => {
  const [formData, setFormData] = useState({
    title: "",
    duration: "",
    fee: "",
    certification: "Yes",
    eligibility: "Any UG",
    lessons: "",
    students: "",
    description: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState("");
  const [courseList, setCourseList] = useState([]);

  const token = localStorage.getItem("adminToken");

  // FETCH ALL COURSES
  const fetchCourses = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/courses`);
      setCourseList(res.data);
    } catch (err) {
      console.error("Error fetching courses:", err);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (preview) URL.revokeObjectURL(preview);
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.description) {
      alert("Please fill in at least the title and description.");
      return;
    }

    const data = new FormData();
    data.append("title", formData.title);
    data.append("duration", formData.duration);
    data.append("fee", formData.fee);
    data.append("certification", formData.certification);
    data.append("eligibility", formData.eligibility);
    data.append("lessons", formData.lessons);
    data.append("students", formData.students);
    data.append("description", formData.description);
    if (image) data.append("image", image);

    try {
      await axios.post(`${API_BASE_URL}/courses`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage(`Course "${formData.title}" added successfully!`);
      setFormData({
        title: "",
        duration: "",
        fee: "",
        certification: "Yes",
        eligibility: "Any UG",
        lessons: "",
        students: "",
        description: "",
      });
      setImage(null);
      setPreview("");
      fetchCourses();
    } catch (err) {
      setMessage("Failed to add course. Please try again.");
      console.error(err);
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this course?")) return;
    try {
      await axios.delete(`${API_BASE_URL}/courses/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchCourses();
    } catch (err) {
      console.error("Error deleting course:", err);
    }
  };

  return (
    <div className="add-course">
      <h1>Add New Course</h1>

      {message && <p className="success-message">{message}</p>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Course Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter course title"
            required
          />
        </div>

        <div className="form-group">
          <label>Duration</label>
          <input
            type="text"
            name="duration"
            value={formData.duration}
            onChange={handleChange}
            placeholder="e.g. 45 Days"
          />
        </div>

        <div className="form-group">
          <label>Fee</label>
          <input
            type="text"
            name="fee"
            value={formData.fee}
            onChange={handleChange}
            placeholder="e.g. ₹25,000"
          />
        </div>

        <div className="form-group">
          <label>Certification</label>
          <input
            type="text"
            name="certification"
            value={formData.certification}
            onChange={handleChange}
            placeholder="e.g. Yes"
          />
        </div>

        <div className="form-group">
          <label>Eligibility</label>
          <input
            type="text"
            name="eligibility"
            value={formData.eligibility}
            onChange={handleChange}
            placeholder="e.g. Any UG"
          />
        </div>

        <div className="form-group">
          <label>Number of Lessons</label>
          <input
            type="number"
            name="lessons"
            value={formData.lessons}
            onChange={handleChange}
            placeholder="e.g. 10"
            min="0"
          />
        </div>

        <div className="form-group">
          <label>Max Students</label>
          <input
            type="number"
            name="students"
            value={formData.students}
            onChange={handleChange}
            placeholder="e.g. 25"
            min="0"
          />
        </div>

        <div className="form-group">
          <label>Course Description (HTML supported) *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter course description (you can use HTML tags)"
            rows="8"
            required
          ></textarea>
        </div>

        <div className="form-group">
          <label>Course Image</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {preview && (
            <div className="image-preview">
              <img src={preview} alt="Course Preview" />
            </div>
          )}
        </div>

        <button type="submit" className="submit-btn">
          Add Course
        </button>
      </form>

      {/* COURSE LIST */}
      <h2 style={{ marginTop: "30px" }}>All Courses</h2>
      <div className="course-list">
        {courseList.length === 0 && <p>No courses added yet.</p>}
        {courseList.map((course) => (
          <div key={course._id} className="course-card">
            {course.image && (
              <img
                src={`${FILE_BASE_URL}${course.image}`}
                alt={course.title}
                className="course-thumb"
              />
            )}
            <div className="course-info">
              <h3>{course.title}</h3>
              <p>
                Duration: {course.duration} | Fee: {course.fee}
              </p>
            </div>
            <button
              className="delete-btn"
              onClick={() => handleDelete(course._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AddCourse;
