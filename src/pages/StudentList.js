import React, { useContext } from 'react';
import { StudentContext } from '../contexts/StudentContext';

const StudentList = () => {
  const { students, favorites, addFavorite } = useContext(StudentContext);
  const isFav = (id) => favorites.some(s => s.id === id);

  return (
    <div className="page">
      <h2>Student List</h2>
      <div className="cards">
        {students.map(student => (
          <div className="card" key={student.id}>
            <div className="card-body">
              <h3>{student.name}</h3>
              <p>ID: {student.id}</p>
              <button onClick={() => addFavorite(student)} disabled={isFav(student.id)}>
                {isFav(student.id) ? 'Added' : 'Add to Favourite'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentList;
