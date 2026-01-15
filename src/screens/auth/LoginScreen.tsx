import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import { Navigation } from '../../types/Type';
import { SafeAreaView } from 'react-native-safe-area-context';

const LoginScreen = () => {

  const navigation = useNavigation<Navigation>();

  return (
    <SafeAreaView>
      <Text>LoginScreen</Text>
      <TextInput
        placeholder="Email"
      />
      <TextInput
        placeholder="Password"
      />
      <Button title="Login" onPress={() => navigation.navigate('BottomTab')} />
      <Button title="Signup" onPress={() => navigation.navigate('SignupScreen')} />
      <Button title="Forget Password" onPress={() => navigation.navigate('ForgetScreen')} />

        <Button title="Google" onPress={() => {}} />
        <Button title="Facebook" onPress={() => {}} />
        <Button title="Apple" onPress={() => {}} />

    </SafeAreaView>
  )
}

export default LoginScreen

const styles = StyleSheet.create({})