import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Navigation } from '../../types/Type';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PricingScreen = () => {
  const navigation = useNavigation<Navigation>();
  return (
    <SafeAreaView>
      <Text>PricingScreen</Text>
      <Button title="Previous" onPress={() => navigation.navigate('ThirdScreenForOnboarding')} />
      <Button title="Skip" onPress={() => navigation.navigate('LoginScreen')} />
    </SafeAreaView>
  )
}

export default PricingScreen

const styles = StyleSheet.create({})