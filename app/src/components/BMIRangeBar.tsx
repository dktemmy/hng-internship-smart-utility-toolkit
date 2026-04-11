import { View } from "react-native";

export const BMIRangeBar = ({ bmi }: { bmi: number }) => {
    // Logic to calculate pointer position (simplified)
    const getPosition = () => {
        if (!bmi) return '0%';
        const pos = ((bmi - 15) / (40 - 15)) * 100;
        return `${Math.min(Math.max(pos, 0), 100)}%`;
    };

    return (
        <View className="w-full h-2 flex-row rounded-full overflow-hidden my-6">
            <View className="flex-1 bg-yellow-400" /> 
            <View className="flex-1 bg-blue-400" />  
            <View className="flex-1 bg-orange-400" /> 
            <View className="flex-1 bg-red-400" />   
            
        </View>
    );
};