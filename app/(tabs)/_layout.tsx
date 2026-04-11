import { Ionicons, MaterialCommunityIcons, Octicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';
import useTheme from '../src/context/ThemeContext';

const TabsLayout = () => {
    const { COLORS, isDarkMode } = useTheme();

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: COLORS.blueAccent, // Use that signature blue from the UI
                tabBarInactiveTintColor: COLORS.textSecondary,
                tabBarShowLabel: true,
                tabBarLabelStyle: {
                    fontSize: 10,
                    fontWeight: '800',
                    letterSpacing: 0.5,
                    marginBottom: Platform.OS === 'ios' ? 0 : 12,
                },
                tabBarStyle: {
                    backgroundColor: isDarkMode ? 'rgba(18, 18, 18, 0.94)' : 'rgba(255, 255, 255, 0.9)',
                    position: 'absolute',
                    bottom: 20, // Lift it off the bottom for a "dock" look
                    left: 20,
                    right: 20,
                    borderRadius: 24,
                    height: 70,
                    borderTopWidth: 0, // Removes the ugly line
                    elevation: 0,
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 10 },
                    shadowOpacity: 0.3,
                    shadowRadius: 20,
                    paddingBottom: Platform.OS === 'ios' ? 20 : 0, // Handle notch
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: "HOME",
                    tabBarIcon: ({ focused, color }) => (
                        <MaterialCommunityIcons
                            name={focused ? 'view-grid' : 'view-grid-outline'}
                            size={22}
                            color={color}
                        />
                    )
                }}
            />
            <Tabs.Screen
                name="Convert"
                options={{
                    title: "CONVERT",
                    tabBarIcon: ({ focused, color }) => (
                        <MaterialCommunityIcons
                            name="swap-horizontal"
                            size={24}
                            color={color}
                        />
                    )
                }}
            />
            <Tabs.Screen
                name="Markert" // Fixed typo from 'Markert'
                options={{
                    title: "MARKET",
                    tabBarIcon: ({ color }) => (
                        <Octicons name="graph" size={20} color={color} />
                    )
                }}
            />
            <Tabs.Screen
                name="BMICalc"
                options={{
                    title: "BMI CALC",
                    tabBarIcon: ({ color }) => (
                        <MaterialCommunityIcons name='heart-pulse' size={20} color={color} />)
                }}
            />
            <Tabs.Screen
                name="Tools"
                options={{
                    title: "TOOLS",
                    tabBarIcon: ({ color }) => (
                        <Ionicons name="settings-sharp" size={22} color={color} />
                    )
                }}
            />
        </Tabs>
    );
};

export default TabsLayout;