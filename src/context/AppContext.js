import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentWeek, setCurrentWeek] = useState(1);
  const [doneExercises, setDoneExercises] = useState({}); // { day: { exId: true } }
  const [schedule, setSchedule] = useState({
    1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: []
  });

  // ฟังก์ชันเพิ่มท่าลงตาราง
  const addToSchedule = (day, exercise) => {
    setSchedule(prev => ({
      ...prev,
      [day]: [...(prev[day] || []), exercise]
    }));
  };

  // --- เพิ่มฟังก์ชันลบท่าออกจากตาราง (เพื่อใช้กับระบบ Toggle) ---
  const removeFromSchedule = (day, exId) => {
    setSchedule(prev => ({
      ...prev,
      [day]: prev[day].filter(item => item.exId !== exId)
    }));
  };

  // ฟังก์ชันรีเซ็ตเพื่อเริ่มสัปดาห์ใหม่
  const resetWeek = () => {
    setDoneExercises({}); 
    setCurrentWeek(prev => prev + 1); 
  };

  return (
    <AppContext.Provider value={{ 
      schedule, 
      setSchedule,
      addToSchedule, 
      removeFromSchedule, // *** ส่งฟังก์ชันนี้ออกไปใช้งาน ***
      currentWeek, 
      doneExercises, 
      setDoneExercises,
      resetWeek 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);