// import { API_URL, API_KEY, APP_NAME } from '@env';
import StackNavigation from './src/navigation/stack/StackNavigation';
import React from 'react';
import { StatusBar, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';


export default function App() {

  // console.log('API URL:', API_URL);
  // console.log('API Key:', API_KEY);
  // console.log('App Name:', APP_NAME);

  return (
    <SafeAreaProvider>
      <StackNavigation />
      <StatusBar hidden={true} />
    </SafeAreaProvider>
  );
}


