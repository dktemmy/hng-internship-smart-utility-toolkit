import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SettingItem } from "../components/SettingsItem";
import useTheme from "../context/ThemeContext";

export const ToolScreen = () => {
    const { COLORS, toggleDarkMode } = useTheme();
    const [isToggleOn, setIsToggleOn] = useState<boolean>(false)
    const [isNotificationOn, setIsNotificationOn] = useState<boolean>(false)

    return (
        <ScrollView className="flex-1 px-6 pt-10" style={{ backgroundColor: COLORS.background }}
            contentContainerStyle={{ paddingBottom: 45 }}
        >
            {/* Profile Header */}
            <View className="p-8 rounded-[40px] mb-8 flex-row items-center" style={{ backgroundColor: COLORS.surface }}>
                <View className="ml-5 flex-1">
                    <View className="flex-row items-center justify-between">
                        <Text className="text-2xl font-black text-white uppercase">Olanrewaju</Text>
                        <View className="bg-blue-500/20 px-2 py-1 rounded-lg">
                            <Text className="text-[8px] font-black text-blue-400">PRO USER</Text>
                        </View>
                    </View>
                    <Text className="text-[12px] opacity-50 text-white">alex.rivera@utility.io</Text>
                    <Text className="text-[10px] font-bold text-blue-400 mt-1 tracking-widest uppercase">Member Since 2026</Text>
                </View>
            </View>

            {/* Preference Section */}
            <Text className="text-[10px] font-black tracking-widest opacity-40 uppercase mb-4 ml-2">Preference Configuration</Text>
            <SettingItem
                icon="weather-night"
                title="Dark Mode"
                subtitle="System-wide obsidian theme"
                type="switch"
                value={isToggleOn}
                onPress={() => {
                    setIsToggleOn(!isToggleOn)
                    toggleDarkMode()
                }}

            />
            <SettingItem
                icon="bell-outline"
                title="Push Notifications"
                subtitle="Real-time alerts & triggers"
                type="switch"
                value={isNotificationOn}
                onPress={() => setIsNotificationOn(!isNotificationOn)}

            />

            {/* Account Security Section */}
            <Text className="text-[10px] font-black tracking-widest opacity-40 uppercase mb-4 mt-6 ml-2">Account Security</Text>
            <SettingItem
                icon="key-variant"
                title="Security Keys"
                subtitle="Hardware-level authentication"
                type="arrow"
            />
            <SettingItem
                icon="history"
                title="Login History"
                subtitle="Last active: 2 minutes ago"
                type="arrow"
            />

            {/* Dangerous Action */}
            <TouchableOpacity
                className="mt-8 py-6 rounded-[32px] border border-red-900/30 items-center"
                style={{ backgroundColor: 'rgba(127, 29, 29, 0.1)' }}
            >
                <Text className="text-red-500 font-black tracking-widest text-[12px] uppercase">Terminate Session</Text>
            </TouchableOpacity>

            <Text className="text-center text-[10px] opacity-20 font-bold my-10 tracking-widest">
                BUILD V2.10.6 OBSIDIAN-GLASS
            </Text>
        </ScrollView>
    );
};