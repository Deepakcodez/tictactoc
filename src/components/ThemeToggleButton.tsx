import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { useThemeStore } from '../store/Theme.store';
import Feather from '@react-native-vector-icons/feather';

const ThemeToggleButton = () => {
  const toggleTheme = useThemeStore(s => s.toggleTheme);
  const theme = useThemeStore(s => s.theme);

  return (
    <TouchableOpacity onPress={toggleTheme}>
      {theme === 'light' ? (
        <Feather name="sun" size={24} />
      ) : (
        <Feather name="moon" size={24} color={'#ffff'} />
      )}
    </TouchableOpacity>
  );
};

export default ThemeToggleButton;

const styles = StyleSheet.create({});
