import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Navigation } from '../../types/Type'
import { useNavigation } from '@react-navigation/native'

const FirstScreenForOnboarding = () => {
  const navigation = useNavigation<Navigation>();
  return (
    <SafeAreaView>
      <Text>FirstScreenForOnboarding</Text>
      <Button title="Next" onPress={() => navigation.navigate('SecondScreenForOnboarding')} />
    </SafeAreaView>
  )
}

export default FirstScreenForOnboarding

const styles = StyleSheet.create({})