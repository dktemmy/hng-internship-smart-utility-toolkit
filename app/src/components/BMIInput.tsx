import { Text, TextInput, View } from "react-native";
import useTheme from "../context/ThemeContext";

type BMIInputProps = {
    label: string;
    value: string;
    unit: string;
    onChange: (val: string) => void;
    icon?: any;
}

export const BMIInput = ({ label, value, unit, onChange, icon }: BMIInputProps) => {
    const { COLORS } = useTheme();

    return (
        <View className="p-6 rounded-[40px] mb-4 relative" style={{ backgroundColor: COLORS.surface }}>
            <View className="flex-row justify-between items-center mb-2">
                <Text className="text-[10px] font-black tracking-widest opacity-40 uppercase" style={{ color: COLORS.textPrimary }}>
                    {label}
                </Text>
                {/* Small icon placeholder from screenshot */}
                <View className="w-6 h-6 rounded bg-white/5 items-center justify-center" />
            </View>

            <View className="flex-row items-baseline justify-center py-4">
                <TextInput
                    value={value}
                    onChangeText={onChange}
                    keyboardType="numeric"
                    className="text-6xl font-black text-center"
                    style={{ color: COLORS.textPrimary }}
                />
                <Text className="text-xl font-bold ml-2" style={{ color: COLORS.blueAccent }}>
                    {unit}
                </Text>
            </View>
        </View>
    );
};