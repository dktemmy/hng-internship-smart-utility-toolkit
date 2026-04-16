import { Text, TouchableOpacity } from "react-native";
import useTheme from "../context/ThemeContext";


type ButtonProps = {
    onPress: () => void
}

export const Button = ({ onPress }: ButtonProps) => {
    const { COLORS } = useTheme()
    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPress}
            className="absolute bottom-24 right-8 w-16 h-16 rounded-full items-center justify-center"
            style={{
                backgroundColor: COLORS.blueAccent,
                shadowColor: COLORS.blueAccent,
                shadowOffset: { width: 0, height: 10 },
                shadowOpacity: 0.5,
                shadowRadius: 15,
                elevation: 10,
            }}
        >
            <Text style={{ color: '#FFFFFF', fontSize: 32, fontWeight: '300' }}>+</Text>
        </TouchableOpacity>
    )
}
