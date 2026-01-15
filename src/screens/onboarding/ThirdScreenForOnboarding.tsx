import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native';
import { Navigation } from '../../types/Type';

const ThirdScreenForOnboarding = () => {

  const navigation = useNavigation<Navigation>();
  
  return (
    <SafeAreaView>
      <Text>ThirdScreenForOnboarding</Text>
      <Button title="Previous" onPress={() => navigation.navigate('SecondScreenForOnboarding')} />
      <Button title="Next" onPress={() => navigation.navigate('PricingScreenForOnboarding')} />
    </SafeAreaView>
  )
}

export default ThirdScreenForOnboarding

const styles = StyleSheet.create({})