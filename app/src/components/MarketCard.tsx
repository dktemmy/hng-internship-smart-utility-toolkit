import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, View } from "react-native";
import useTheme from "../context/ThemeContext";

type MarketCardProps = {
    symbol: string;
    name: string;
    rate: string;
    change: string;
    isPositive: boolean;
    icon: keyof typeof MaterialCommunityIcons.glyphMap;
}

export const MarketCard = ({ symbol, name, rate, change, isPositive, icon }: MarketCardProps) => {
    const { COLORS } = useTheme();

    return (
        <View className="flex-row items-center p-5 rounded-[32px] mb-4" style={{ backgroundColor: COLORS.surface }}>
            <View className="bg-white/5 p-3 rounded-2xl mr-4">
                <MaterialCommunityIcons name={icon} size={24} color={COLORS.blueAccent} />
            </View>

            <View className="flex-1">
                <Text className="text-xl font-bold" style={{ color: COLORS.textPrimary }}>{symbol}</Text>
                <Text className="text-[10px] font-bold opacity-50 uppercase" style={{ color: COLORS.textSecondary }}>{name}</Text>
            </View>

            <View className="items-end">
                <Text className="text-xl font-black" style={{ color: COLORS.textPrimary }}>{rate}</Text>
                <Text className="text-[10px] font-bold mt-1" style={{ color: isPositive ? '#4ADE80' : '#F87171' }}>
                    {isPositive ? '+' : ''}{change}%
                </Text>
            </View>
        </View>
    );
};