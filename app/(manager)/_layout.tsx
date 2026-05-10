import { Tabs } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { sizes } from '../../theme/typography';

export default function ManagerLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.royalBlue,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.divider,
          height: 85,
          paddingBottom: 30,
          paddingTop: 4,
        },
        tabBarLabelStyle: {
          fontSize: sizes.xs,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="view-dashboard" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="fleet/index"
        options={{
          title: 'Fleet',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="truck-cargo-container" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="drivers/index"
        options={{
          title: 'Drivers',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="account-group" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="more"
        options={{
          title: 'More',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="dots-horizontal-circle" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen name="trips" options={{ href: null }} />
      <Tabs.Screen name="alerts" options={{ href: null }} /><Tabs.Screen name="fleet/[id]" options={{ href: null }} /><Tabs.Screen name="fleet/camera" options={{ href: null }} /><Tabs.Screen name="drivers/[id]" options={{ href: null }} /><Tabs.Screen name="drivers/assign-trip" options={{ href: null }} />
    </Tabs>
  );
}
