import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

const HeaderProfile = () => {
  return (
    <View style={styles.styling}>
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
    backgroundColor: 'red',
    borderRadius: '50%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
