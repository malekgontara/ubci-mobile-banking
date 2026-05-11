import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#126b4a',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 0.5,
          height: 60,
          paddingBottom: 8,
        },
        tabBarIcon: ({ focused, color }) => {
          let iconName: any;

          if (route.name === 'home') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'accounts') iconName = focused ? 'card' : 'card-outline';
          else if (route.name === 'virements') iconName = focused ? 'swap-horizontal' : 'swap-horizontal-outline';
          else if (route.name === 'settings') iconName = focused ? 'settings' : 'settings-outline';

          return <Ionicons name={iconName} size={24} color={color} />;
        },
      })}
    >
      <Tabs.Screen name="home"     options={{ title: 'Accueil' }} />
      <Tabs.Screen name="accounts" options={{ title: 'Comptes' }} />
      <Tabs.Screen name="virements" options={{ title: 'Virements' }} />
      <Tabs.Screen name="settings" options={{ title: 'Paramètres' }} />
    </Tabs>
  );
}
