import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AppIcon from '@components/AppIcon';

import HomeScreen from '@screens/main/HomeScreen';
import MahasiswaScreen from '@screens/main/MahasiswaScreen';
import ProfileScreen from '@screens/main/ProfileScreen';
import { COLORS } from '@constants/colors';

const Tab = createBottomTabNavigator();

// Mendefinisikan renderer ikon dan opsi di lingkup modul agar tidak dibuat ulang setiap render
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
    return (
      <AppIcon
        name={iconName}
        size={size}
        color={color}
        accessibilityLabel="Home tab"
      />
    );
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
    return (
      <AppIcon
        name={iconName}
        size={size}
        color={color}
        accessibilityLabel="Data Mahasiswa tab"
      />
    );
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
    return (
      <AppIcon
        name={iconName}
        size={size}
        color={color}
        accessibilityLabel="Profile tab"
      />
    );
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
    paddingBottom: 5,
  },
  tabBarLabelStyle: {
    fontSize: 12,
    paddingBottom: 10,
  },
  tabBarItemStyle: {
    paddingVertical: 1,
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
