import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import useTheme from '../context/ThemeContext';


type DateCardProps = {
    selectedDate: string,
    setSelectedDate: (item: string) => void
}
export const DateCard = ({ selectedDate, setSelectedDate }: DateCardProps) => {
    const { COLORS } = useTheme();
  


    const days = [];
    for (let i = 0; i < 5; i++) {
        const date = new Date();
        date.setDate(date.getDate() + i);
        days.push({
            dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
            dayNumber: date.getDate(),
            fullDate: date.toISOString().split('T')[0],
        });
    }

    return (
        <View className="my-4">
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 4 }}
            >
                {days.map((item, index) => {
                    const isSelected = selectedDate === item.fullDate;

                    return (
                        <TouchableOpacity
                            key={item.fullDate}
                            onPress={() => setSelectedDate(item.fullDate)}
                            activeOpacity={0.7}
                            style={{
                                backgroundColor: isSelected ? COLORS.blueAccent : 'rgba(255, 255, 255, 0.05)',
                                borderColor: isSelected ? COLORS.blueAccent : 'rgba(255, 255, 255, 0.1)',
                            }}
                            className="items-center justify-center rounded-2xl mr-3 w-16 h-20 border"
                        >
                            <Text
                                className={`text-[10px] font-black uppercase tracking-tighter ${isSelected ? 'text-white' : 'text-gray-500'}`}
                            >
                                {item.dayName}
                            </Text>
                            <Text
                                className={`text-xl font-bold mt-1`}
                                style={{ color: isSelected ? '#FFFFFF' : COLORS.textPrimary }}
                            >
                                {item.dayNumber}
                            </Text>
                            {index === 0 && !isSelected && (
                                <View className="w-1 h-1 rounded-full mt-1"  style={{backgroundColor: COLORS.blueAccent}}/>
                            )}
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>
        </View>
    );
};