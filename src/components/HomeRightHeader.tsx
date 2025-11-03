import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import ThemeToggleButton from './ThemeToggleButton';
import HeaderProfile from './HeaderProfile';

const HomeRightHeader = () => {
  return (
    <View style={styles.container}>
      <ThemeToggleButton />
      <HeaderProfile />
    </View>
  );
};

export default HomeRightHeader;

const styles = StyleSheet.create({
    container : {
        display : 'flex',
        flexDirection : "row",
        gap : 12,
        alignItems : "center",
        justifyContent : "center",
       
    }
});
