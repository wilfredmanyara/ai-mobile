import { GlassButton } from '@/components/glass/GlassButton'
import { useAppTheme } from '@/lib/theme'
import { useAuth } from '@clerk/clerk-expo'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

const StartPage = () => {
  const { signOut } = useAuth()
  const { colors } = useAppTheme()

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.text, { color: colors.onBackground }]}>
        Welcome
      </Text>
      <GlassButton
        label="Sign Out"
        onPress={() => signOut()}
        variant="primary"
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 24,
  },
  text: {
    fontSize: 24,
    fontWeight: '600',
  },
})

export default StartPage