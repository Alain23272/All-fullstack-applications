import React, { useState } from 'react';
import PropTypes from 'prop-types';

function Child({ changeUser }) {
  const [name, setName] = useState('');
  const [salary, setSalary] = useState('');
  const [location, setLocation] = useState('');
  const [age, setAge] = useState('');

  const handleChange = (event, setStateFunc) => {
    setStateFunc(event.target.value);
  };

  const changefun = () => {
    changeUser(name, salary, location, age);
  };

  return (
    <div className="form-container centered">
      <div className="title">Update User Information</div>
      <div className="form">
        <div className="input-group">
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" value={name} onChange={(e) => handleChange(e, setName)} />
        </div>
        <div className="input-group">
          <label htmlFor="salary">Salary:</label>
          <input type="text" id="salary" value={salary} onChange={(e) => handleChange(e, setSalary)} />
        </div>
        <div className="input-group">
          <label htmlFor="location">Location:</label>
          <input type="text" id="location" value={location} onChange={(e) => handleChange(e, setLocation)} />
        </div>
        <div className="input-group">
          <label htmlFor="age">Age:</label>
          <input type="text" id="age" value={age} onChange={(e) => handleChange(e, setAge)} />
        </div>
        <button className="sign" onClick={changefun}>Change User</button>
      </div>
    </div>
  );
}

Child.propTypes = {
  changeUser: PropTypes.func.isRequired,
};

export default Child;