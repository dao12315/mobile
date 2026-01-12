
import React, { useEffect } from 'react';
import Navigator from './src/routes/Navigator';
import { testFirebaseConnection } from './src/config/firebase';

export default function App() {
  // useEffect(() => {
  //   testFirebaseConnection();
  // }, []);
  
  return (
    <Navigator/>
  );
}
