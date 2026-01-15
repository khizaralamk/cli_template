// ProfileScreen.jsx
import React from 'react'
import {
  View,
  Text,
  Image,
  FlatList,
  Switch,
  Pressable,
  StyleSheet,
  ScrollView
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

const ProfileScreen = () => {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>

        {/* Header */}
        <View style={styles.header}>
          <Image
            style={styles.avatar}
            source={{ uri: 'https://via.placeholder.com/150' }}
          />
          <Text style={styles.name}>User Name</Text>
          <Text style={styles.email}>user@email.com</Text>

          <Pressable style={styles.editButton}>
            <Text style={styles.editText}>Edit Profile</Text>
          </Pressable>
        </View>

        {/* Account */}
        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.card}>
          <Text style={styles.label}>Plan</Text>
          <Text style={styles.value}>Pro</Text>

          <Pressable style={styles.actionButton}>
            <Text style={styles.actionText}>Manage Plan</Text>
          </Pressable>

          <Text style={styles.subValue}>Next billing: 12 Oct 2026</Text>
          <Pressable style={styles.linkButton}>
            <Text style={styles.linkText}>Payment Methods</Text>
          </Pressable>
        </View>

        {/* Usage */}
        <Text style={styles.sectionTitle}>Usage</Text>
        <View style={styles.card}>
          <Text style={styles.value}>Images Generated: 42</Text>
          <Text style={styles.value}>Credits Left: 18</Text>

          <Pressable style={styles.primaryButton}>
            <Text style={styles.primaryText}>Buy Credits</Text>
          </Pressable>
        </View>

        {/* Saved */}
        <Text style={styles.sectionTitle}>Saved Designs</Text>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={[1, 2, 3]}
          keyExtractor={(item) => String(item)}
          renderItem={() => (
            <View style={styles.savedCard}>
              <Image
                style={styles.savedImage}
                source={{ uri: 'https://via.placeholder.com/200' }}
              />
              <Text style={styles.savedText}>Interior</Text>
            </View>
          )}
        />

        {/* Settings */}
        <Text style={styles.sectionTitle}>Settings</Text>
        <View style={styles.settingRow}>
          <Text style={styles.settingText}>Notifications</Text>
          <Switch />
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingText}>Auto-save images</Text>
          <Switch />
        </View>

        {/* Danger / Utility */}
        <Pressable style={styles.linkButton}>
          <Text style={styles.linkText}>Privacy & Security</Text>
        </Pressable>
        <Pressable style={styles.linkButton}>
          <Text style={styles.linkText}>Export Account Data</Text>
        </Pressable>
        <Pressable style={styles.logoutButton}>
          <Text style={styles.logoutText}>Logout</Text>
        </Pressable>

      </ScrollView>
    </SafeAreaView>
  )
}

export default ProfileScreen

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.white,
  },
  container: {
    padding: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    marginBottom: 12,
    backgroundColor: colors.white_50,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.gray_900,
  },
  email: {
    fontSize: 13,
    color: colors.gray_500,
    marginBottom: 12,
  },
  editButton: {
    borderWidth: 1,
    borderColor: colors.gray_300,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  editText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.gray_700,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.gray_900,
    marginBottom: 12,
    marginTop: 10,
  },
  card: {
    backgroundColor: colors.white_50,
    padding: 14,
    borderRadius: 16,
    marginBottom: 16,
  },
  label: {
    fontSize: 12,
    color: colors.gray_500,
    marginBottom: 4,
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.gray_900,
    marginBottom: 8,
  },
  subValue: {
    fontSize: 12,
    color: colors.gray_500,
    marginTop: 6,
  },
  actionButton: {
    marginTop: 8,
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 18,
    backgroundColor: colors.gray_900,
  },
  actionText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  primaryButton: {
    marginTop: 10,
    backgroundColor: colors.red,
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: 'center',
  },
  primaryText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '600',
  },
  savedCard: {
    marginRight: 12,
    width: 120,
  },
  savedImage: {
    width: '100%',
    height: 120,
    borderRadius: 14,
    backgroundColor: colors.white_50,
  },
  savedText: {
    marginTop: 6,
    fontSize: 12,
    color: colors.gray_700,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  settingText: {
    fontSize: 14,
    color: colors.gray_700,
  },
  linkButton: {
    paddingVertical: 10,
  },
  linkText: {
    fontSize: 13,
    color: colors.gray_700,
    fontWeight: '600',
  },
  logoutButton: {
    marginTop: 10,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.red,
    alignItems: 'center',
  },
  logoutText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.red,
  },
})
