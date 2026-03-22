import Ionicons from '@expo/vector-icons/Ionicons'
import { Tabs } from 'expo-router'

import { Colors, Navigation } from '@/styles'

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
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'home-sharp' : 'home-outline'} color={color} size={24} />
          ),
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: 'About',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? 'information-circle' : 'information-circle-outline'}
              color={color}
              size={24}
            />
          ),
        }}
      />
    </Tabs>
  )
}
