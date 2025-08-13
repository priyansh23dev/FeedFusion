import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import { Provider } from 'react-redux';
import { store } from './src/store/store';
import { AuthProvider } from './src/context/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';


export default function HomeScreen() {


  return (
    <Provider store={store}>

      <AuthProvider>
        <AppNavigator/>
      </AuthProvider>
      
    </Provider>
  );
}
