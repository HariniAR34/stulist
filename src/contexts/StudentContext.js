import React, { createContext, useState } from 'react';

export const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
  const initialStudents = [
    { id: '001', name: 'Prabu' },
    { id: '002', name: 'Madhumitha' },
    { id: '003', name: 'Thangam' },
    { id: '004', name: 'Sridhar' },
    { id: '005', name: 'Sowbarnika' },
    { id: '006', name: 'Udhaya' },
    { id: '007', name: 'Shakthi Nandha' },
    { id: '008', name: 'Meera' },
    { id: '009', name: 'Bhavani' },
    { id: '010', name: 'Divya' },
    { id: '011', name: 'Swetha' },
    { id: '012', name: 'Vivishaa' }
  ];

  
  const [students] = useState(initialStudents);
  const [favorites, setFavorites] = useState([]);

  const addFavorite = (student) => {
    setFavorites(prev => {
      if (prev.find(s => s.id === student.id)) return prev;
      return [...prev, student];
    });
  };

  const removeFavorite = (id) => {
    setFavorites(prev => prev.filter(s => s.id !== id));
  };

  return (
    <StudentContext.Provider value={{ students, favorites, addFavorite, removeFavorite }}>
      {children}
    </StudentContext.Provider>
  );
};

export default StudentContext;
