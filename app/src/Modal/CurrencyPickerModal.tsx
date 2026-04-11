import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Modal, Text, TouchableOpacity, View } from 'react-native';

// Defining a specific type for the currency objects
type CurrencyItem = {
    code: string;
    name: string;
    icon: any
};

type CurrencyPickerProps = {
    visible: boolean;
    onClose: () => void;
    onSelect: (code: string) => void; // Must accept the string parameter
    selectedCode: string;
    currencies: CurrencyItem[];
    COLORS: any;
};

export const CurrencyPickerModal = ({
    visible,
    onClose,
    onSelect,
    selectedCode,
    currencies = [],
    COLORS
}: CurrencyPickerProps) => (
    <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={onClose}
    >
        <TouchableOpacity
            activeOpacity={1}
            onPress={onClose}
            className="flex-1 justify-end bg-black/50"
        >
            <View
                className="p-8 rounded-t-[40px] border-t border-white/10"
                style={{ backgroundColor: COLORS.surface }}
            >
                {/* Grab Handle */}
                <View className="w-12 h-1 bg-white/20 self-center rounded-full mb-6" />

                <Text
                    className="text-xl font-black mb-6 text-center"
                    style={{ color: COLORS.textPrimary }}
                >
                    Select Currency
                </Text>

                <View className="flex-row flex-wrap justify-between">
                    {currencies.map((item) => {
                        const isSelected = selectedCode === item.code;

                        return (
                            <TouchableOpacity
                                key={item.code}
                                onPress={() => onSelect(item.code)}
                                className="w-[48%] p-5 rounded-[24px] mb-4 flex-row items-center border"
                                style={{
                                    backgroundColor: isSelected ? COLORS.blueAccent : 'rgba(255,255,255,0.03)',
                                    borderColor: isSelected ? COLORS.blueAccent : 'transparent'
                                }}
                            >
                                <MaterialCommunityIcons
                                    name={item.icon}
                                    size={20}
                                    color={isSelected ? '#000' : COLORS.textSecondary}
                                />
                                <Text
                                    className="ml-3 font-bold"
                                    style={{ color: isSelected ? '#000' : COLORS.textPrimary }}
                                >
                                    {item.code}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {/* Cancel Button for extra UX safety */}
                <TouchableOpacity onPress={onClose} className="mt-2 py-4">
                    <Text className="text-center font-bold opacity-50" style={{ color: COLORS.textSecondary }}>
                        Cancel
                    </Text>
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    </Modal>
);