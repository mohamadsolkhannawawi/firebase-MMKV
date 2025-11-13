import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

import HomeScreen from '@screens/main/HomeScreen';
import MahasiswaScreen from '@screens/main/MahasiswaScreen';
import ProfileScreen from '@screens/main/ProfileScreen';
import { COLORS } from '@constants/colors';

const Tab = createBottomTabNavigator();

// Define icon renderers and options at module scope so they are not recreated each render
const HomeOptions = {
  tabBarIcon: ({
    focused,
    color,
    size,
  }: {
    focused: boolean;
    color: string;
    size: number;
  }) => {
    const iconName = focused ? 'home' : 'home-outline';
    return <Icon name={iconName} size={size} color={color} />;
  },
};

const MahasiswaOptions = {
  tabBarIcon: ({
    focused,
    color,
    size,
  }: {
    focused: boolean;
    color: string;
    size: number;
  }) => {
    const iconName = focused ? 'school' : 'school-outline';
    return <Icon name={iconName} size={size} color={color} />;
  },
};

const ProfileOptions = {
  tabBarIcon: ({
    focused,
    color,
    size,
  }: {
    focused: boolean;
    color: string;
    size: number;
  }) => {
    const iconName = focused ? 'person-circle' : 'person-circle-outline';
    return <Icon name={iconName} size={size} color={color} />;
  },
};

const commonScreenOptions = {
  headerShown: false,
  tabBarActiveTintColor: COLORS.primary,
  tabBarInactiveTintColor: 'gray',
  tabBarStyle: {
    backgroundColor: COLORS.background,
    borderTopWidth: 0,
    elevation: 10,
  },
  tabBarLabelStyle: {
    fontSize: 12,
    paddingBottom: 5,
  },
  tabBarItemStyle: {
    paddingVertical: 5,
  },
};

const TabNavigator = () => {
  return (
    <Tab.Navigator screenOptions={commonScreenOptions}>
      <Tab.Screen name="Home" component={HomeScreen} options={HomeOptions} />
      <Tab.Screen
        name="Data Mahasiswa"
        component={MahasiswaScreen}
        options={MahasiswaOptions}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={ProfileOptions}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;
