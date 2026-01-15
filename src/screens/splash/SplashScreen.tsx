import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Navigation } from '../../types/Type';


const SplashScreen = () => {
  const navigation = useNavigation<Navigation>();

  useEffect(()=>{
    setTimeout(()=>{
      navigation.navigate('FirstScreenForOnboarding')
    }, 2000)
  },[])


  return (
    <SafeAreaView>
      <Text>This is splash screen</Text>
    </SafeAreaView>
  )
}

export default SplashScreen

const styles = StyleSheet.create({})