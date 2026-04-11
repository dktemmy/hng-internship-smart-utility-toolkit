import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import useTheme from "../context/ThemeContext";


type CardsProps = {
    title: string,
    subTitle: string,
    icon?: keyof typeof MaterialCommunityIcons.glyphMap;
    onPress?: () => void; // Added for navigation later
}

export const Cards = ({ title, subTitle, icon, onPress }: CardsProps) => {
    const { COLORS } = useTheme();
    
    return (
        <TouchableOpacity
            onPress={onPress}
            className="p-6 rounded-[32px] border relative overflow-hidden"
            style={{ 
                backgroundColor: COLORS.surface,
                borderColor: COLORS.border // Added border color to theme for Light Mode visibility
            }}
            activeOpacity={0.7}
        >
            <View className="flex-row justify-between items-start">
                <View className="flex-1 pr-4">
                    <Text className="text-2xl font-bold tracking-tight"
                        style={{ color: COLORS.textPrimary }}
                    >
                        {title}
                    </Text>
                    <Text className="mt-1 font-medium"
                        style={{ color: COLORS.textSecondary }}
                    >
                        {subTitle}
                    </Text>
                </View>
                {/* Fallback to a default icon if none provided */}
                <MaterialCommunityIcons 
                    name={icon || "plus-circle-outline"} 
                    size={28} 
                    color="#F472B6" 
                />
            </View>
            
            <Text className="font-black text-[10px] mt-6 tracking-[2px] uppercase"
                style={{ color: COLORS.blueAccent }}
            >
                Tap for more
            </Text>
        </TouchableOpacity>
    );
};