import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import StackNavigator from './stack';
import ProfileScreen from '../screens/ProfileScreen';
import { NavigationContainer } from '@react-navigation/native';
import { Text, View } from 'react-native';
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';
import HomeScreen from '../screens/HomeScreen';
import { useThemeStore } from '../store/Theme.store';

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
            headerRight: () => (
              <View
                style={{
                  height: 42,
                  width: 42,
                  marginRight: 16,
                  backgroundColor: 'red',
                  borderRadius: '50%',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 24, color: 'white' }}>D</Text>
              </View>
            ),
            headerStyle: {
              marginHorizontal: 22,
              backgroundColor: colors.background,
            },
           
            headerShadowVisible: false,
            tabBarLabel: 'Home',
            tabBarBadge: '1',
            tabBarIcon: ({ focused }) => (
              <FontAwesome6
                name="building-shield"
                size={24}
                iconStyle="solid"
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
