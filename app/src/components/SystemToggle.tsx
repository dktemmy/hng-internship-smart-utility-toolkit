import { Text, TouchableOpacity, View } from "react-native";
import useTheme from "../context/ThemeContext";

export const SystemToggle = ({ active, onSelect }: { active: 'metric' | 'imperial', onSelect: (val: 'metric' | 'imperial') => void }) => {
    const { COLORS } = useTheme();

    return (
        <View className="flex-row p-1 rounded-full mb-8" style={{ backgroundColor: '#1A1A1A' }}>
            {['metric', 'imperial'].map((sys) => (
                <TouchableOpacity
                    key={sys}
                    onPress={() => onSelect(sys as any)}
                    className="flex-1 py-3 rounded-full items-center justify-center"
                    style={{ backgroundColor: active === sys ? COLORS.blueAccent : 'transparent' }}
                >
                    <Text className="font-bold capitalize" style={{ color: active === sys ? '#000' : COLORS.textSecondary }}>
                        {sys}
                    </Text>
                </TouchableOpacity>
            ))}
        </View>
    );
};