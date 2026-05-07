import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#2196F3' }}>
      <Tabs.Screen 
        name="index" 
        options={{ 
          title: "Início",
          tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} />
        }} 
      />
      <Tabs.Screen 
        name="gps" 
        options={{ 
          title: "GPS",
          tabBarIcon: ({ color }) => <Ionicons name="location" size={24} color={color} />
        }} 
      />
      <Tabs.Screen 
        name="mapa" 
        options={{ 
          title: "Mapa",
          tabBarIcon: ({ color }) => <Ionicons name="map" size={24} color={color} />
        }} 
      />
      <Tabs.Screen 
        name="camera" 
        options={{ 
          title: "Entrega",
          tabBarIcon: ({ color }) => <Ionicons name="qr-code" size={24} color={color} />
        }} 
      />
    </Tabs>
  );
}