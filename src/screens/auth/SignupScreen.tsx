import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { Navigation } from '../../types/Type';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SignupScreen = () => {

  const navigation = useNavigation<Navigation>();

  
  return (
    <SafeAreaView>
      <Text>SignupScreen</Text>
      <TextInput placeholder="Email" />
      <TextInput placeholder="Password" />
      <TextInput placeholder="Confirm Password" />
      <Button title="Signup" onPress={() => {}} />
      <Button title="Previous" onPress={() => navigation.navigate('LoginScreen')} />
      <Button title="Google" onPress={() => {}} />
      <Button title="Facebook" onPress={() => {}} />
      <Button title="Apple" onPress={() => {}} />
    </SafeAreaView>
  )
}

export default SignupScreen

const styles = StyleSheet.create({})