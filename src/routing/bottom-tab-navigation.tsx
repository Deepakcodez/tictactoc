import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ProfileScreen from '../screens/ProfileScreen';
import { NavigationContainer } from '@react-navigation/native';
import Feather from '@react-native-vector-icons/feather';
import Lucide from '@react-native-vector-icons/lucide';
import HomeScreen from '../screens/HomeScreen';
import { useThemeStore } from '../store/Theme.store';
import HomeRightHeader from '../components/HomeRightHeader';

const Tab = createBottomTabNavigator();

export default function BottomTab() {
  const colors = useThemeStore(state => state.colors);

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: true,
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: colors.background,
            shadowColor: 'transparent',
            elevation: 0,
            marginHorizontal: 22,
          },

          headerTintColor: colors.text,
          headerTitleStyle: {
            fontSize: 20,
            fontWeight: 'light',
          },
          tabBarLabelStyle: {
            color: colors.text,
          },
          tabBarStyle: {
            backgroundColor: colors.background,
            borderTopWidth: 0.5,
            borderTopColor: colors.border,
            height: 60,
          },
          headerRight: () => <HomeRightHeader />,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.text,
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            headerTitle: 'Dashboard',
            tabBarLabel: 'Home',
            tabBarIcon: ({ focused }) => (
              <Feather
                name="home"
                size={24}
                color={focused ? colors.primary : '#999'}
              />
            ),
          }}
        />
        <Tab.Screen
          name="Leaderboard"
          component={HomeScreen}
          options={{
            headerTitle: 'Leaderboard',
            tabBarLabel: 'Leaderboard',
            tabBarIcon: ({ focused }) => (
              <Feather
                name="trending-up"
                size={24}
                color={focused ? colors.primary : '#999'}
              />
            ),
          }}
        />
        <Tab.Screen
          name="Notification"
          component={HomeScreen}
          options={{
            tabBarLabel: 'Notification',
            tabBarIcon: ({ focused }) => (
              <Feather
                name="bell"
                size={24}
                color={focused ? colors.primary : '#999'}
              />
            ),
          }}
        />
        <Tab.Screen
          name="Matches"
          component={ProfileScreen}
          options={{
            headerTitle: 'Matches',
            tabBarLabel: 'Matches',
            tabBarIcon: ({ focused }) => (
              <Lucide
                name="gamepad-2"
                size={24}
                color={focused ? colors.primary : '#999'}
              />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
