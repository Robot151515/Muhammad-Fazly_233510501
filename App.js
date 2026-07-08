import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

import CourseSummaryScreen from './screens/CourseSummaryScreen';
import MeetingListScreen from './screens/MeetingListScreen';
import ScheduleScreen from './screens/ScheduleScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;
              if (route.name === 'Ringkasan') {
                iconName = focused ? 'layers' : 'layers-outline';
              } else if (route.name === 'Pertemuan') {
                iconName = focused ? 'albums' : 'albums-outline';
              } else if (route.name === 'Jadwal') {
                iconName = focused ? 'time' : 'time-outline';
              }
              return <Ionicons name={iconName} size={size + 2} color={color} />;
            },
            tabBarActiveTintColor: '#FF6B6B',
            tabBarInactiveTintColor: '#A0AEC0',
            tabBarShowLabel: true,
            tabBarStyle: {
              position: 'absolute',
              bottom: 16,
              left: 16,
              right: 16,
              elevation: 10,
              backgroundColor: '#FFFFFF',
              borderRadius: 24,
              height: 70,
              paddingBottom: 10,
              paddingTop: 10,
              shadowColor: '#FF6B6B',
              shadowOffset: { width: 0, height: 10 },
              shadowOpacity: 0.15,
              shadowRadius: 20,
              borderTopWidth: 0,
            },
            tabBarLabelStyle: {
              fontWeight: '700',
              fontSize: 11,
            },
            headerStyle: {
              backgroundColor: '#FAFAFA',
              elevation: 0,
              shadowOpacity: 0,
              borderBottomWidth: 0,
              height: 100,
            },
            headerTitleStyle: {
              fontWeight: '900',
              color: '#2D3748',
              fontSize: 22,
            },
            headerTitleAlign: 'center',
          })}
        >
          <Tab.Screen 
            name="Ringkasan" 
            component={CourseSummaryScreen} 
            options={{ title: 'Ringkasan' }} 
          />
          <Tab.Screen 
            name="Pertemuan" 
            component={MeetingListScreen} 
            options={{ title: 'Pertemuan' }} 
          />
          <Tab.Screen 
            name="Jadwal" 
            component={ScheduleScreen} 
            options={{ title: 'Jadwal' }} 
          />
        </Tab.Navigator>
      </NavigationContainer>
    </>
  );
}
