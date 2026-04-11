import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import useTheme from "../context/ThemeContext";
import { FormatWithCommas } from "../utils/FormatWithComma";

type CurrencyCardProps = {
    sendVal: string;
    receiveVal: string;
    sendCurrency?: string;
    receiveCurrency?: string;
    onSendValueChange?: (val: string) => void;
    onSwap?: () => void;
    onSelectSend?: () => void;
    onSelectReceive?: () => void;
}

export const CurrencyCard = ({
    sendVal, receiveVal, sendCurrency, receiveCurrency,
    onSendValueChange, onSwap, onSelectSend, onSelectReceive
}: CurrencyCardProps) => {
    const { COLORS } = useTheme();


    const InputSection = ({ label, value, currency, editable, onChange, onPress }: any) => {
        const displayedValue = FormatWithCommas(value)
        return (

            <View
                className="p-6 rounded-[32px] mb-2"
                style={{ backgroundColor: COLORS.surface }}
            >
                <Text className="text-[10px] font-black tracking-[2px] opacity-50 uppercase mb-3" style={{ color: COLORS.textPrimary }}>
                    {label}
                </Text>
                <View className="flex-row items-center justify-between">
                    <TextInput
                        value={displayedValue}
                        onChangeText={onChange}
                        editable={editable}
                        keyboardType="numeric"
                        placeholder="0.00"
                        placeholderTextColor={COLORS.textSecondary}
                        className={`flex-1 ${displayedValue.length < 8 ? 'text-4xl' : 'text-2xl'}  font-black p-0`}
                        style={{ color: COLORS.textPrimary }}
                    />
                    <TouchableOpacity
                        onPress={onPress}
                        className="flex-row items-center px-4 py-2 rounded-2xl bg-white/5 border border-white/10"
                    >
                        <Text className="font-bold mr-2 text-lg" style={{ color: COLORS.textPrimary }}>
                            {currency}
                        </Text>
                        <MaterialCommunityIcons name='chevron-down' size={20} color={COLORS.textPrimary} />
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    return (
        <View className="relative">
            {/* Send Card */}
            <InputSection
                label="Send"
                value={sendVal}
                currency={sendCurrency}
                onChange={onSendValueChange}
                onPress={onSelectSend}
                editable={true}
            />

            {/* Floating Swap Button */}
            <TouchableOpacity
                onPress={onSwap}
                activeOpacity={0.9}
                className="absolute left-[40%] top-[42%] z-10 w-14 h-14 rounded-full justify-center items-center shadow-xl"
                style={{
                    backgroundColor: COLORS.blueAccent,
                    shadowColor: COLORS.blueAccent,
                    shadowOpacity: 0.4,
                    shadowRadius: 10,
                }}
            >
                <MaterialCommunityIcons name='swap-vertical' size={26} color="#000" />
            </TouchableOpacity>

            {/* Receive Card */}
            <InputSection
                label="Receive"
                value={receiveVal}
                currency={receiveCurrency}
                onPress={onSelectReceive}
                editable={false}
            />
        </View>
    );
};