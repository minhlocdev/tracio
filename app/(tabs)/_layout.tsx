import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';

import { Colors, Navigation } from '@/styles';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Navigation.tabBarActiveColor,
        tabBarInactiveTintColor: Navigation.tabBarInactiveColor,
        tabBarStyle: Navigation.tabBar,
        tabBarLabelStyle: Navigation.tabBarLabel,
        headerStyle: {
          backgroundColor: Colors.deepNavy,
        },
        headerShadowVisible: false,
        headerTintColor: Colors.textPrimary,
      }}
    >
      <Tabs.Screen
        name='index'
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => <Ionicons name={focused ? 'home-sharp' : 'home-outline'} color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name='explore'
        options={{
          title: 'Explore',
          tabBarIcon: ({ color, focused }) => <Ionicons name={focused ? 'search' : 'search-outline'} color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name='record'
        options={{
          title: 'Record',
          tabBarIcon: ({ color, focused }) => <Ionicons name={focused ? 'mic' : 'mic-outline'} color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name='group'
        options={{
          title: 'Group',
          tabBarIcon: ({ color, focused }) => <Ionicons name={focused ? 'people' : 'people-outline'} color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name='me'
        options={{
          title: 'Me',
          tabBarIcon: ({ color, focused }) => <Ionicons name={focused ? 'person' : 'person-outline'} color={color} size={24} />,
        }}
      />
    </Tabs>
  );
}
