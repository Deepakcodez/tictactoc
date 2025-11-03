import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { ThemedView } from './wrappers/ThemedView';
import ThemedText from './wrappers/ThemedText';


const Header = () => {

  return (
    <View>
      <ThemedView style={{ paddingVertical: 22 }}>
        <ThemedText style={{ fontSize: 45, lineHeight: 34 }}>Hello,</ThemedText>
        <View style={styles.nameContainer}>
          <ThemedText style={{ fontSize: 45, lineHeight: 55 }}>
            Deepak Kumar
          </ThemedText>
          <Text style={[{ fontSize: 39,  }]}>👋</Text>
        </View>
      </ThemedView>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  nameContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});
