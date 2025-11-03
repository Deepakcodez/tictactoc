import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ProfileScreen from '../screens/ProfileScreen';
import { NavigationContainer } from '@react-navigation/native';
import Feather from '@react-native-vector-icons/feather';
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
          headerStyle: {
            backgroundColor: colors.background,
            shadowColor: 'transparent',
            elevation: 0,
          },
          headerTintColor: colors.text,
          headerTitleStyle: {
            fontSize: 20,
            fontWeight: 'light',
          },
          tabBarStyle: {
            backgroundColor: colors.background,
            borderTopWidth: 0.5,
            borderTopColor: colors.border,
            height: 60,
          },
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.text,
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            headerShown: true,
            headerTitle: 'Dashboard',
            headerRight: () => <HomeRightHeader />,
            headerStyle: {
              marginHorizontal: 22,
              backgroundColor: colors.background,
            },

            headerShadowVisible: false,
            tabBarLabel: 'Home',
            tabBarBadge: '1',
            tabBarIcon: ({ focused }) => (
              <Feather
                name="home"
                size={24}
                color={focused ? '#007AFF' : '#999'}
              />
            ),
          }}
        />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
