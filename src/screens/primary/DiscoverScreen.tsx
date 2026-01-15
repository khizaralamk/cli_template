import React from 'react'
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
  FlatList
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

const MOCK_RESULTS = Array.from({ length: 8 }).map((_, i) => ({
  id: String(i),
  title: `Design Inspiration ${i + 1}`
}))

const DiscoverScreen = () => {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.heading}>Discover</Text>

        <View style={styles.searchRow}>
          <TextInput
            placeholder="Search interiors, styles, rooms"
            placeholderTextColor={colors.gray_400}
            style={styles.searchInput}
          />
          <Pressable style={styles.searchButton}>
            <Text style={styles.searchButtonText}>Search</Text>
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>Trending</Text>

        <FlatList
          data={MOCK_RESULTS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Pressable style={styles.resultCard}>
              <Text style={styles.resultText}>{item.title}</Text>
              <View style={styles.redIndicator} />
            </Pressable>
          )}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      </View>
    </SafeAreaView>
  )
}

export default DiscoverScreen

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.white
  },
  container: {
    paddingHorizontal: 16,
    paddingTop: 12
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.gray_900,
    marginBottom: 16
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24
  },
  searchInput: {
    flex: 1,
    height: 44,
    backgroundColor: colors.white_50,
    borderRadius: 24,
    paddingHorizontal: 18,
    fontSize: 14,
    color: colors.gray_900,
    borderWidth: 1,
    borderColor: colors.gray_200
  },
  searchButton: {
    marginLeft: 10,
    backgroundColor: colors.red,
    paddingHorizontal: 18,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center'
  },
  searchButtonText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '600'
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.gray_700,
    marginBottom: 12
  },
  resultCard: {
    backgroundColor: colors.white_50,
    padding: 14,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  resultText: {
    fontSize: 14,
    color: colors.gray_700,
    fontWeight: '500'
  },
  redIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.red
  },
  separator: {
    height: 10
  }
})
