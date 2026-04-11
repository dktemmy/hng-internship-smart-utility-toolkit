import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import useTheme from "../context/ThemeContext";

type ConversionCardProps = {
    label: string;
    value: string;
    unit: string;
    icon: keyof typeof MaterialCommunityIcons.glyphMap;
    editable?: boolean;
    onChangeText?: (text: string) => void;
    onUnitPress?: () => void;
};

export const ConversionCard = ({
    label, value, unit, icon, editable = true, onChangeText, onUnitPress
}: ConversionCardProps) => {
    const { COLORS } = useTheme();

    return (
        <View
            className="p-8 rounded-[40px] relative overflow-hidden mb-2"
            style={{ backgroundColor: COLORS.surface }}
        >
            {/* Ghost Background Icon */}
            <View className="absolute -right-4 -bottom-4 opacity-10">
                <MaterialCommunityIcons name={icon} size={140} color={COLORS.textSecondary} />
            </View>

            <View className="flex-row justify-between items-center mb-4">
                <Text className="font-black text-[10px] tracking-[2px] opacity-60" style={{ color: COLORS.textPrimary }}>
                    {label.toUpperCase()}
                </Text>

                {/* Custom Unit Picker Button */}
                <TouchableOpacity
                    onPress={onUnitPress}
                    className="flex-row items-center bg-black/20 dark:bg-white/10 px-4 py-2 rounded-full"
                >
                    <Text className="font-bold mr-2" style={{ color: COLORS.textPrimary }}>{unit}</Text>
                    <MaterialCommunityIcons name="chevron-down" size={16} color={COLORS.textPrimary} />
                </TouchableOpacity>
            </View>

            <TextInput
                value={value}
                onChangeText={onChangeText}
                editable={editable}
                keyboardType="numeric"
                placeholder="0"
                placeholderTextColor={COLORS.textSecondary}
                className="text-6xl font-black p-0"
                style={{ color: COLORS.textPrimary }}
            />
        </View>
    );
};