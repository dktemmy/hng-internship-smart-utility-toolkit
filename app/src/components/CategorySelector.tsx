import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, TouchableOpacity } from "react-native";
import useTheme from "../context/ThemeContext";


type CategorySelevctorProps = {
    title: string
    icon?: keyof typeof MaterialCommunityIcons.glyphMap;
    onPress?: () => void
    isActive: boolean;

}
export const CategorySelector = ({ title, icon, onPress, isActive }: CategorySelevctorProps) => {
    const { COLORS } = useTheme();
    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.8}
            className={`items-center justify-center p-4 rounded-[28px] w-[95px] border-2 ${isActive ? 'bg-white/5' : 'bg-transparent'
                }`}
            style={{ borderColor: isActive ? COLORS.blueAccent : 'transparent' }}
        >
            <MaterialCommunityIcons
                name={icon}
                size={22}
                color={isActive ? COLORS.blueAccent : COLORS.textSecondary}
            />
            <Text
                className="text-[10px] font-black mt-2 tracking-widest uppercase"
                style={{ color: isActive ? COLORS.textPrimary : COLORS.textSecondary }}
            >
                {title}
            </Text>
        </TouchableOpacity>
    )
}