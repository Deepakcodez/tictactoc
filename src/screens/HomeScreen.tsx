import React from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Text,
  View,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../routing/stack';
import ThemedText from '../components/wrappers/ThemedText';
import { useThemeStore } from '../store/Theme.store';
import { ThemedView } from '../components/wrappers/ThemedView';
import Header from '../components/Header';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

const HomeScreen = () => {
  const toggleTheme = useThemeStore(s => s.toggleTheme);
  const colors = useThemeStore(s => s.colors);

  return (
    <ThemedView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Header/>
        <View style={styles.inner}>
          <ThemedText variant="title">Hello World</ThemedText>
          <ThemedText variant="subtitle">
            This is dynamic theme text!
          </ThemedText>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: colors.primary }]}
            onPress={toggleTheme}
            activeOpacity={0.8}
          >
            <Text style={{ color: colors.secondaryText }}>Change Theme</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ThemedView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: 16,
  },
  inner: {
    alignItems: 'center',
  },
  button: {
    marginTop: 20,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
  },
});
