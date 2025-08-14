import { useState } from 'react';
import Child from './child';
import './parent.css';



function Parent() {
    const [name, setName] = useState('n1');
    const [salary, setSalary] = useState('0');
    const [location, setLocation] = useState('n1');
    const [age, setAge] = useState('0');

    const changeUser = (n, s, l, a) => {
        setName(n);
        setSalary(s);
        setLocation(l);
        setAge(a);
    };

    return (
        <div className="container1">
            <div className="input-section">
                <h2>Update User Information</h2>
                <Child changeUser={changeUser} />
            </div>
            <div className="display-section">
                <h2>User Information</h2>
                <div className="user-info">
                    <p>Name: {name}</p>
                    <p>Salary: {salary}</p>
                    <p>Location: {location}</p>
                    <p>Age: {age}</p>
                </div>
            </div>
        </div>
    );
}

export default Parent;