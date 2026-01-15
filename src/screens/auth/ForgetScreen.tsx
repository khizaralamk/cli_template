import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import { Navigation } from '../../types/Type';
import { SafeAreaView } from 'react-native-safe-area-context';

const ForgetScreen = () => {
  const navigation = useNavigation<Navigation>();
  return (
    <SafeAreaView>
      <Text>ForgetScreen</Text>
      <TextInput placeholder="Email" />
      <Button title="Send" onPress={() => {}} />
      <Button title="Previous" onPress={() => navigation.navigate('LoginScreen')} />
    </SafeAreaView>
  )
}

export default ForgetScreen

const styles = StyleSheet.create({})