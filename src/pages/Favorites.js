import React, { useContext } from 'react';
import { StudentContext } from '../contexts/StudentContext';

const Favorites = () => {
  const { favorites, removeFavorite } = useContext(StudentContext);

  return (
    <div className="page">
      <h2>Favourite Students</h2>
      {favorites.length === 0 ? (
        <p className="empty">No favourite students yet. Add some from Student List.</p>
      ) : (
        <div className="cards">
          {favorites.map(s => (
            <div className="card" key={s.id}>
              <div className="card-body">
                <h3>{s.name}</h3>
                <p>ID: {s.id}</p>
                <button className="remove" onClick={() => removeFavorite(s.id)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
