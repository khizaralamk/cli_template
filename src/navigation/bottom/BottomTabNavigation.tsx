import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Tab } from '../../utils/Util'
import HomeScreen from '../../screens/primary/HomeScreen'
import GenerateScreen from '../../screens/primary/GenerateScreen'
import ProfileScreen from '../../screens/primary/ProfileScreen'
import DiscoverScreen from '../../screens/primary/DiscoverScreen'
import HistoryScreen from '../../screens/primary/HistoryScreen'

const BottomTabNavigation = () => {
  return (
   <>
     <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Discover" component={DiscoverScreen} />
      <Tab.Screen name="Generate" component={GenerateScreen} />
      <Tab.Screen name="History" component={HistoryScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
     </Tab.Navigator>

   </>
  ) 
}

export default BottomTabNavigation

const styles = StyleSheet.create({})