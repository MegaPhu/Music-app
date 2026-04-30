import React, { createContext, useContext, useState } from 'react';

// สร้าง Context
const FavoriteContext = createContext();

// สร้าง Provider
export const FavoriteProvider = ({ children }) => {
  const [favoriteSongs, setFavoriteSongs] = useState([]);

  // ฟังก์ชันสลับสถานะเพลงโปรด
  const toggleFavorite = (song) => {
    setFavoriteSongs(prev => {
      const isExisting = prev.find(s => s.id === song.id);
      
      if (isExisting) {
        // ถ้ามีอยู่แล้ว → ลบออก
        return prev.filter(s => s.id !== song.id);
      } else {
        // ถ้ายังไม่มี → เพิ่มเข้าไป
        return [...prev, { ...song, isFavorite: true }];
      }
    });
  };

  // ตรวจสอบว่าเพลงนี้เป็นเพลงโปรดหรือไม่
  const isFavorite = (songId) => {
    return favoriteSongs.some(song => song.id === songId);
  };

  return (
    <FavoriteContext.Provider 
      value={{ 
        favoriteSongs, 
        toggleFavorite, 
        isFavorite 
      }}
    >
      {children}
    </FavoriteContext.Provider>
  );
};

// สร้าง Hook สำหรับใช้ง่ายๆ
export const useFavorite = () => {
  const context = useContext(FavoriteContext);
  if (!context) {
    throw new Error('useFavorite must be used within FavoriteProvider');
  }
  return context;
};