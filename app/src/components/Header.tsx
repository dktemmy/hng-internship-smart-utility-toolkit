import { MaterialCommunityIcons } from "@expo/vector-icons"
import { Text, View } from "react-native"
import useTheme from "../context/ThemeContext"



export const Header = ({ headerText }: { headerText?: string }) => {

    const { COLORS } = useTheme()
    return (
        <View className="flex-row justify-between items-center mb-8">
            <View className="flex-row items-center space-x-2">
                <MaterialCommunityIcons name="view-grid" size={20} color="#A5C9FF" />
                <Text className="font-black text-lg tracking-widest"
                    style={{ color: COLORS.blueAccent }}
                >
                    UTILITY
                </Text>
            </View>
            <Text
                className="text-3xl font-extrabold tracking-tight"
                style={{ color: COLORS.textPrimary }}

            >{headerText}</Text>
        </View>
    )
}