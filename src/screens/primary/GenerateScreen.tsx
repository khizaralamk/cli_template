import React from 'react'
import {
  View,
  Text,
  TextInput,
  Image,
  ScrollView,
  StyleSheet,
  Pressable,
  Switch,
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

const GenerateScreen = () => {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>Generate Interior</Text>

        <View style={styles.field}>
          <Text style={styles.label}>Room Type</Text>
          <TextInput style={styles.input} placeholder="Bedroom, Living Room…" />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Room Size</Text>
          <TextInput style={styles.input} placeholder="e.g. 12x14 ft" />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Interior Style</Text>
          <TextInput style={styles.input} placeholder="Modern, Minimal…" />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Color Preference</Text>
          <TextInput style={styles.input} placeholder="Neutral, Warm…" />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Budget Range</Text>
          <TextInput style={styles.input} placeholder="$ / $$ / $$$" />
        </View>

        <View style={styles.switchRow}>
          <Text style={styles.label}>Lighting Preference</Text>
          <Switch />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Additional Instructions</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Any extra details…"
            multiline
          />
        </View>

        <Pressable style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Generate Image</Text>
        </Pressable>

        <View style={styles.preview}>
          <Image
            style={styles.image}
            source={{ uri: 'https://via.placeholder.com/400x500' }}
          />
          <Text style={styles.description}>Generated Description</Text>
        </View>

        <View style={styles.actionsRow}>
          <Pressable style={styles.secondaryButton}>
            <Text style={styles.secondaryText}>Regenerate</Text>
          </Pressable>
          <Pressable style={styles.secondaryButton}>
            <Text style={styles.secondaryText}>Edit</Text>
          </Pressable>
        </View>

        <View style={styles.actionsRow}>
          <Pressable style={styles.ghostButton}>
            <Text style={styles.ghostText}>Save</Text>
          </Pressable>
          <Pressable style={styles.ghostButton}>
            <Text style={styles.ghostText}>Share</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default GenerateScreen

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.white,
  },
  container: {
    padding: 16,
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.gray_900,
    marginBottom: 20,
  },
  field: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    color: colors.gray_700,
    marginBottom: 6,
    fontWeight: '600',
  },
  input: {
    height: 44,
    backgroundColor: colors.white_50,
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 14,
    color: colors.gray_900,
    borderWidth: 1,
    borderColor: colors.gray_200,
  },
  textArea: {
    height: 90,
    textAlignVertical: 'top',
    paddingTop: 12,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  primaryButton: {
    backgroundColor: colors.red,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '600',
  },
  preview: {
    marginTop: 20,
    marginBottom: 10,
  },
  image: {
    width: '100%',
    height: 260,
    borderRadius: 16,
    backgroundColor: colors.white_50,
  },
  description: {
    marginTop: 10,
    fontSize: 13,
    color: colors.gray_500,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  secondaryButton: {
    flex: 1,
    marginHorizontal: 5,
    backgroundColor: colors.gray_900,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '600',
  },
  ghostButton: {
    flex: 1,
    marginHorizontal: 5,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.gray_300,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ghostText: {
    color: colors.gray_700,
    fontSize: 13,
    fontWeight: '600',
  },
})
