import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import SplashScreen from '../../screens/splash/SplashScreen'
import { Stack } from '../../utils/Util'
import BottomTabNavigation from '../bottom/BottomTabNavigation'
import FirstScreenForOnboarding from '../../screens/onboarding/FirstScreenForOnboarding'
import SecondScreenForOnboarding from '../../screens/onboarding/SecondScreenForOnboarding'
import ThirdScreenForOnboarding from '../../screens/onboarding/ThirdScreenForOnboarding'
import PricingScreen from '../../screens/pricings/PricingScreen'
import LoginScreen from '../../screens/auth/LoginScreen'
import SignupScreen from '../../screens/auth/SignupScreen'
import ForgetScreen from '../../screens/auth/ForgetScreen'

const StackNavigation = () => {
  
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="FirstScreenForOnboarding" component={FirstScreenForOnboarding} />
        <Stack.Screen name="SecondScreenForOnboarding" component={SecondScreenForOnboarding} />
        <Stack.Screen name="ThirdScreenForOnboarding" component={ThirdScreenForOnboarding} />
        <Stack.Screen name="PricingScreenForOnboarding" component={PricingScreen} />
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="SignupScreen" component={SignupScreen} />
        <Stack.Screen name="ForgetScreen" component={ForgetScreen} />
        <Stack.Screen name="BottomTab" component={BottomTabNavigation} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default StackNavigation

const styles = StyleSheet.create({})