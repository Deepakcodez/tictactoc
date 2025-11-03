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
        <Header />
        {/* banner */}
        <View style={styles.banner}>
          <Text>Banner</Text>
        </View>
        {/* game button */}
        <View style={styles.startGameContainer}>
          <ThemedText style={styles.startGameText}>Start Game</ThemedText>
          <View style={styles.startbtnContainer}>
            <TouchableOpacity style={styles.startBtn}>
              <Text>Play with</Text>
              <Text>BOT</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.startBtn}>
              <Text>Play with</Text>
              <Text>BOT</Text>
            </TouchableOpacity>
          </View>
        </View>
        {/* game button */}
        <View style={styles.startGameContainer}>
          <ThemedText style={styles.startGameText}>Start Game</ThemedText>
          <View style={styles.startbtnContainer}>
            <TouchableOpacity style={styles.startBtn}>
              <Text>Play with</Text>
              <Text>BOT</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.startBtn}>
              <Text>Play with</Text>
              <Text>BOT</Text>
            </TouchableOpacity>
          </View>
        </View>
        {/* game button */}
        <View style={styles.startGameContainer}>
          <ThemedText style={styles.startGameText}>Start Game</ThemedText>
          <View style={styles.startbtnContainer}>
            <TouchableOpacity style={styles.startBtn}>
              <Text>Play with</Text>
              <Text>BOT</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.startBtn}>
              <Text>Play with</Text>
              <Text>BOT</Text>
            </TouchableOpacity>
          </View>
        </View>
        {/* game button */}
        <View style={styles.startGameContainer}>
          <ThemedText style={styles.startGameText}>Start Game</ThemedText>
          <View style={styles.startbtnContainer}>
            <TouchableOpacity style={styles.startBtn}>
              <Text>Play with</Text>
              <Text>BOT</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.startBtn}>
              <Text>Play with</Text>
              <Text>BOT</Text>
            </TouchableOpacity>
          </View>
        </View>
        {/* game button */}
        <View style={styles.startGameContainer}>
          <ThemedText style={styles.startGameText}>Start Game</ThemedText>
          <View style={styles.startbtnContainer}>
            <TouchableOpacity style={styles.startBtn}>
              <Text>Play with</Text>
              <Text>BOT</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.startBtn}>
              <Text>Play with</Text>
              <Text>BOT</Text>
            </TouchableOpacity>
          </View>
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
  banner: {
    width: '100%',
    height: 200,
    backgroundColor: 'gray',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  startGameContainer : {
    paddingVertical : 24
  },
  startGameText : {
    fontSize : 20,
    fontWeight : 'bold',
  },
  startbtnContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
  startBtn: {
    flex : 1,
    backgroundColor: 'gray',
    borderRadius : 10,
    height :100,
    justifyContent: 'center',
    alignItems: 'center',
    margin : 10

  },
});
