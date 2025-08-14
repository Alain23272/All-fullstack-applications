
import { useState } from 'react';
import './mathcalc.css';

const MathCalculator = () => {
  const [formData, setFormData] = useState({
    firstNumber: '',
    secondNumber: '',
    operation: 'subtract'
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Your Spring backend URL
  const API_BASE_URL = 'http://localhost:8081';

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Reset states
    setLoading(true);
    setError(null);
    setResult(null);
    
    try {
      // Validate inputs are numbers
      const a = parseInt(formData.firstNumber);
      const b = parseInt(formData.secondNumber);
      
      if (isNaN(a) || isNaN(b)) {
        throw new Error('Please enter valid numbers');
      }
      
      // Check for division by zero
      if (formData.operation === 'divide' && b === 0) {
        throw new Error('Cannot divide by zero');
      }
      
      const endpoint = formData.operation;
      const url = `${API_BASE_URL}/api/math/${endpoint}?a=${a}&b=${b}`;
      console.log(`Making request to: ${url}`);
      
      // CORS FIX: Remove credentials mode since you're using wildcard origin
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'application/json'
        }
        // Removed credentials: 'include' which was causing the CORS error
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error response:', errorText);
        throw new Error(`Server error: ${response.status} ${response.statusText}`);
      }
      
      // Get the raw text first for debugging
      const rawText = await response.text();
      console.log('Raw response:', rawText);
      
      // Parse the text as JSON
      let data;
      try {
        data = rawText ? JSON.parse(rawText) : null;
      } catch (jsonError) {
        console.error('JSON parse error:', jsonError, 'Raw text:', rawText);
        throw new Error('Invalid JSON response from server');
      }
      
      setResult(data);
    } catch (err) {
      console.error('Error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='centerdiv'>
    <div className="calculator-container">
      <h2>Math Calculator</h2>
      <form onSubmit={handleSubmit} className="calculator-form">
        <div className="form-group">
          <label htmlFor="firstNumber">First Number:</label>
          <input
            type="number"
            id="firstNumber"
            name="firstNumber"
            value={formData.firstNumber}
            onChange={handleInputChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="secondNumber">Second Number:</label>
          <input
            type="number"
            id="secondNumber"
            name="secondNumber"
            value={formData.secondNumber}
            onChange={handleInputChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="operation">Operation:</label>
          <select
            id="operation"
            name="operation"
            value={formData.operation}
            onChange={handleInputChange}
          >
            <option value="add">Addition</option>
            <option value="subtract">Subtraction</option>
            <option value="multiply">Multiplication</option>
            <option value="divide">Division</option>
          </select>
        </div>
        
        <button type="submit" className="calculate-btn" disabled={loading}>
          {loading ? 'Calculating...' : 'Calculate'}
        </button>
      </form>
      
      {result !== null && (
        <div className="result-container">
          <h3>Result:</h3>
          <p className="result">{result}</p>
        </div>
      )}
      
      {error && (
        <div className="error-container">
          <p className="error">{error}</p>
        </div>
      )}
    </div>
    </div>
  );
};

export default MathCalculator;
