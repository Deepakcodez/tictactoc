import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useThemeStore } from '../../store/Theme.store';

type ThemedViewProps = {
  children?: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
};

export const ThemedView = ({ children, style }: ThemedViewProps) => {
  const colors = useThemeStore(state => state.colors);

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background }, style]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
});
