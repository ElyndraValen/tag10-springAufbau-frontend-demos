import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './PersonList.css';

function PersonList() {
  const [persons, setPersons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/persons')
      .then(response => {
        setPersons(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Fehler:', error);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="container"><div className="loading">Lädt...</div></div>;

  return (
    <div className="container">
      <h1>Personen-Verwaltung</h1>
      <p className="engine-badge">Framework: <strong>React</strong></p>
      <div className="stats"><p>Gesamt: <strong>{persons.length}</strong> Personen</p></div>
      <table>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Telefon</th>
            <th>Stadt</th><th>Position</th><th>Firma</th>
          </tr>
        </thead>
        <tbody>
          {persons.map(person => (
            <tr key={person.id}>
              <td>{person.id}</td>
              <td>{person.fullName}</td>
              <td>{person.email}</td>
              <td>{person.phone}</td>
              <td>{person.city}</td>
              <td>{person.jobTitle}</td>
              <td>{person.company}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PersonList;
