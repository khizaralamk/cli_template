// HomeScreen.jsx
import React from 'react'
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Dimensions
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const colors = {
  white: '#ffffff',
  white_50: '#f5f5f5',
  red: '#FF1125',
  gray_900: '#111111',
  gray_700: '#444444',
  gray_500: '#6b6b6b',
  gray_400: '#9e9e9e',
  gray_300: '#c7c7c7',
  gray_200: '#e0e0e0',
}

const { width } = Dimensions.get('window')
const CARD_WIDTH = (width - 36) / 2

const DATA = Array.from({ length: 10 }).map((_, i) => ({
  id: String(i),
  title: `Interior Idea ${i + 1}`,
  image: 'https://via.placeholder.com/400x600'
}))

const HomeScreen = () => {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.heading}>Discover</Text>
          <TextInput
            placeholder="see what others are creating"
            placeholderTextColor={colors.gray_400}
            style={styles.search}
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.actions}
        >
          <Pressable style={[styles.action, styles.actionPrimary]}>
            <Text style={styles.actionPrimaryText}>Generate</Text>
          </Pressable>
          <Pressable style={styles.action}>
            <Text style={styles.actionText}>History</Text>
          </Pressable>
          <Pressable style={styles.action}>
            <Text style={styles.actionText}>Saved</Text>
          </Pressable>
          <Pressable style={styles.action}>
            <Text style={styles.actionText}>Upload</Text>
          </Pressable>
        </ScrollView>

        <FlatList
          data={DATA}
          numColumns={2}
          scrollEnabled={false}
          keyExtractor={(item) => item.id}
          columnWrapperStyle={styles.column}
          renderItem={({ item }) => (
            <Pressable style={styles.card}>
              <Image source={{ uri: item.image }} style={styles.image} />
              <View style={styles.cardFooter}>
                <Text style={styles.cardText}>{item.title}</Text>
                <View style={styles.redDot} />
              </View>
            </Pressable>
          )}
        />
      </ScrollView>
    </SafeAreaView>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.white
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.gray_900,
    marginBottom: 12
  },
  search: {
    height: 44,
    borderRadius: 24,
    backgroundColor: colors.white_50,
    paddingHorizontal: 18,
    fontSize: 14,
    color: colors.gray_900,
    borderWidth: 1,
    borderColor: colors.gray_200
  },
  actions: {
    paddingVertical: 16,
    paddingLeft: 12
  },
  action: {
    backgroundColor: colors.white,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 22,
    marginRight: 10,
    borderWidth: 1,
    borderColor: colors.gray_300
  },
  actionText: {
    color: colors.gray_700,
    fontSize: 13,
    fontWeight: '600'
  },
  actionPrimary: {
    backgroundColor: colors.red,
    borderColor: colors.red
  },
  actionPrimaryText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '600'
  },
  column: {
    justifyContent: 'space-between',
    paddingHorizontal: 12
  },
  card: {
    width: CARD_WIDTH,
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: colors.white_50
  },
  image: {
    width: '100%',
    height: CARD_WIDTH * 1.4
  },
  cardFooter: {
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  cardText: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.gray_700
  },
  redDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.red
  }
})
