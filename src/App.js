import React, { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    email: '',
    fullName: '',
    address: '',
    city: '',
    province: '',
    postalCode: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
      <div className="App" style={{ padding: '20px', fontFamily: 'Arial' }}>
        <h2>Data Entry Form</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Email:</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>
          <div>
            <label>Full Name:</label>
            <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required />
          </div>
          <div>
            <label>Address:</label>
            <input type="text" name="address" value={formData.address} onChange={handleChange} required />
          </div>
          <div>
            <label>City:</label>
            <input type="text" name="city" value={formData.city} onChange={handleChange} required />
          </div>
          <div>
            <label>Province:</label>
            <select name="province" value={formData.province} onChange={handleChange} required>
              <option value="">Select Province</option>
              <option value="Ontario">Ontario</option>
              <option value="Quebec">Quebec</option>
              <option value="British Columbia">British Columbia</option>
              <option value="Alberta">Alberta</option>
              <option value="Manitoba">Manitoba</option>
              <option value="Saskatchewan">Saskatchewan</option>
              <option value="Nova Scotia">Nova Scotia</option>
              <option value="New Brunswick">New Brunswick</option>
              <option value="Newfoundland and Labrador">Newfoundland and Labrador</option>
              <option value="Prince Edward Island">Prince Edward Island</option>
              <option value="Northwest Territories">Northwest Territories</option>
              <option value="Yukon">Yukon</option>
              <option value="Nunavut">Nunavut</option>
            </select>
          </div>
          <div>
            <label>Postal Code:</label>
            <input type="text" name="postalCode" value={formData.postalCode} onChange={handleChange} required />
          </div>
          <button type="submit">Submit</button>
        </form>

        {submitted && (
            <div style={{ marginTop: '30px' }}>
              <p><span style={{ color: 'green' }}>Email:</span> {formData.email}</p>
              <p><span style={{ color: 'green' }}>Full Name:</span> {formData.fullName}</p>
              <p><span style={{ color: 'green' }}>Address:</span> {formData.address}</p>
              <p><span style={{ color: 'green' }}>City:</span> {formData.city}</p>
              <p><span style={{ color: 'green' }}>Province:</span> {formData.province}</p>
              <p><span style={{ color: 'green' }}>Postal Code:</span> {formData.postalCode}</p>
            </div>
        )}
      </div>
  );
}

export default App;
