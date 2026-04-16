import { Text, TouchableOpacity, View } from "react-native";
import useTheme from "../context/ThemeContext";
import { Task, TaskCategory } from "../utils/Storage";

interface TaskCardProps {
    task: Task;
    onToggle: (id: string) => void;
    onLongPress: (id: string) => void

}

export const TaskCard = ({ task, onToggle, onLongPress }: TaskCardProps) => {
    const { COLORS } = useTheme();


    const categoryColors: Record<TaskCategory, string> = {
        HEALTH: COLORS.blueAccent,
        WORK: '#A855F7',
        PERSONAL: '#94A3B8',
    };

    const accentColor = categoryColors[task.category] || COLORS.textPrimary;

    return (
        <TouchableOpacity
            onPress={(id) => onToggle(task.id)}
            delayLongPress={500}
            onLongPress={(id) => onLongPress(task.id)}
            activeOpacity={0.8}
            className="flex-row items-center justify-between p-5 mb-4 rounded-[30px] border"
            style={{
                backgroundColor: COLORS.surface,
                borderColor: 'rgba(255, 255, 255, 0.05)',
            }}
        >
            <View className="flex-row items-center flex-1">
                <View
                    className="w-7 h-7 rounded-full border-2 items-center justify-center mr-4"
                    style={{
                        borderColor: task.completed ? COLORS.blueAccent : 'rgba(255, 255, 255, 0.2)',
                        backgroundColor: task.completed ? COLORS.blueAccent : 'transparent',
                    }}
                >
                    {task.completed && (
                        <Text style={{ color: '#000', fontSize: 14, fontWeight: '900' }}>✓</Text>
                    )}
                </View>
                <Text
                    className="text-base font-medium flex-1"
                    style={{
                        color: COLORS.textPrimary,
                        opacity: task.completed ? 0.5 : 1,
                        textDecorationLine: task.completed ? 'line-through' : 'none',
                    }}
                >
                    {task.text}
                </Text>
            </View>
            <View className="flex-row items-center gap-2">
                <Text
                    className="text-[10px] font-black tracking-widest text-gray-500 uppercase"
                >
                    {task.category}
                </Text>
                <View
                    className="w-2.5 h-2.5 rounded-full"
                    style={{
                        backgroundColor: accentColor,
                        shadowColor: accentColor,
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.6,
                        shadowRadius: 4,
                        elevation: 4
                    }}
                />
            </View>
        </TouchableOpacity>
    );
};