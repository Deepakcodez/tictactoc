import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { useThemeStore } from '../store/Theme.store';

const HeaderProfile = () => {
  const colors = useThemeStore(state => state.colors);

  return (
    <View style={[styles.styling, { backgroundColor: colors.primary }]}>
      <Text style={{ fontSize: 24, color: 'white' }}>D</Text>
    </View>
  );
};

export default HeaderProfile;

const styles = StyleSheet.create({
  styling: {
    height: 42,
    width: 42,
    marginRight: 16,
    borderRadius: '50%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
