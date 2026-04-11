import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Switch, Text, TouchableOpacity, View } from "react-native";
import useTheme from "../context/ThemeContext";

type SettingItemProps = {
    icon: keyof typeof MaterialCommunityIcons.glyphMap;
    title: string;
    subtitle: string;
    type: 'switch' | 'arrow' | 'toggle';
    value?: boolean;
    onPress?: () => void;
    rightElement?: React.ReactNode;
}

export const SettingItem = ({ icon, title, subtitle, type, value, onPress, rightElement }: SettingItemProps) => {
    const { COLORS } = useTheme();

    return (
        <TouchableOpacity
            activeOpacity={0.7}
            onPress={onPress}
            disabled={type === 'switch'}
            className="flex-row items-center p-5 rounded-[32px] mb-3"
            style={{ backgroundColor: COLORS.surface }}
        >
            <View className="w-12 h-12 rounded-2xl bg-white/5 items-center justify-center mr-4">
                <MaterialCommunityIcons name={icon} size={22} color={COLORS.blueAccent} />
            </View>

            <View className="flex-1">
                <Text className="font-bold text-[16px]" style={{ color: COLORS.textPrimary }}>{title}</Text>
                <Text className="text-[11px] opacity-50" style={{ color: COLORS.textPrimary }}>{subtitle}</Text>
            </View>

            {type === 'switch' && (
                <Switch
                    value={value}
                    onValueChange={onPress}
                    trackColor={{ false: '#333', true: COLORS.blueAccent }}
                    thumbColor="#FFF"
                />
            )}
            {type === 'arrow' && <MaterialCommunityIcons name="chevron-right" size={20} color={COLORS.textSecondary} />}
            {type === 'toggle' && rightElement}
        </TouchableOpacity>
    );
};