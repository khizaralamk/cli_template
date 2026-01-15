// HistoryScreen.jsx
import React from 'react'
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  Button,
  Pressable,
  ActivityIndicator,
  Modal
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const HistoryScreen = () => {
  return (
    <SafeAreaView>
      <Text>History</Text>

      <Text>Search</Text>
      <TextInput placeholder="Search past designs, tags, dates" />

      <Text>Filters</Text>
      <Pressable><Text>All</Text></Pressable>
      <Pressable><Text>Favorites</Text></Pressable>
      <Pressable><Text>With Reference Image</Text></Pressable>
      <Pressable><Text>Failed</Text></Pressable>

      <Text>Sort</Text>
      <Pressable><Text>Newest</Text></Pressable>
      <Pressable><Text>Oldest</Text></Pressable>

      <FlatList
        data={[]}
        keyExtractor={(item: any) => item.id}
        renderItem={({ item }) => (
          <View>
            <Image />
            <Text>{/* title */}</Text>
            <Text>{/* date/time */}</Text>
            <Text>{/* style, room type, palette tags */}</Text>
            <Button title="Re-generate" />
            <Button title="Edit Elements" />
            <Button title="Save" />
            <Button title="Share" />
            <Button title="Delete" />
          </View>
        )}
        ListEmptyComponent={<Text>No history yet</Text>}
      />

      <Button title="Clear All" />
      <Button title="Load More" />
      <ActivityIndicator />

    </SafeAreaView>
  )
}

export default HistoryScreen
