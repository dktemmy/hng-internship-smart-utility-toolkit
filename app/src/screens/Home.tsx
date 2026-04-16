import { FlatList, Text, TouchableOpacity, View } from "react-native"
import { Header } from "../components/Header"

import { useEffect, useState } from "react"
import { Button } from "../components/Button"
import { DateCard } from "../components/DateCard"
import { TaskCard } from "../components/TaskCard"
import useTheme from "../context/ThemeContext"
import { AddTaskModal } from "../Modal/AddTaskModal"
import { TaskActionModal } from "../Modal/TaskActionModal"
import { getTime } from "../utils/getTime"
import { getItem, saveItem, STORAGE_KEYS, Task, TaskCategory } from "../utils/Storage"


export const Home = () => {
    const { COLORS } = useTheme()
    const [greeting, setGreeting] = useState(getTime(new Date().getHours()).label);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [catText, setCatText] = useState<'ALL' | 'WORK' | 'PERSONAL' | 'HEALTH'>('ALL')
    const CATEGORIES = ['ALL', 'WORK', 'PERSONAL', 'HEALTH'] as const;
    const [visible, setVisible] = useState<boolean>(false)
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [newTaskCategory, setNewTaskCategory] = useState<TaskCategory>('WORK');
    const [isMenuVisible, setIsMenuVisible] = useState(false);
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {

        const interval = setInterval(() => {
            const currentHour = new Date().getHours();
            setGreeting(getTime(currentHour).label);
        }, 60000);

        return () => clearInterval(interval); // Cleanup on unmount
    }, []);

    useEffect(() => {
        const loadTasks = async () => {
            try {
                const savedTasks = await getItem(STORAGE_KEYS.TASKS);
                const savedDate = await getItem(STORAGE_KEYS.DATE_VAL)
                const savedCat = await getItem(STORAGE_KEYS.TASK_CAT)

                if (savedTasks) setTasks(savedTasks);
                if (savedDate) setSelectedDate(savedDate)
                if (savedCat) setCatText(savedCat)
            } finally {
                setIsLoaded(false)
            }

        };
        loadTasks();
    }, []);

    useEffect(() => {
        if (isLoaded) return
        saveItem(STORAGE_KEYS.TASKS, tasks);
    }, [tasks, isLoaded]);

    const handleAddTask = () => {
        if (newTaskTitle.trim().length === 0) return;

        const newTask: Task = {
            id: Date.now().toString(),
            text: newTaskTitle,
            category: newTaskCategory,
            completed: false,
            createdAt: selectedDate
        };

        const updatedTasks = [...tasks, newTask];
        setTasks(updatedTasks);
        setNewTaskTitle('');
        setVisible(false);
    };
    const handleOnToggleCard = async (id: string) => {
        const previousTasks = tasks;
        const updatedTasks = tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        );

        setTasks(updatedTasks);
        try {
            await saveItem(STORAGE_KEYS.TASKS, updatedTasks);
        } catch (error) {
            console.error("Failed to save task status:", error);
            setTasks(previousTasks);
        }
    };

    const handleDeleteTask = async (id: string) => {

        const updatedTasks = tasks.filter(task => task.id !== id);


        setTasks(updatedTasks);


        try {
            await saveItem(STORAGE_KEYS.TASKS, updatedTasks);
        } catch (error) {
            console.error("Failed to delete task:", error);
            // If it fails, you could technically alert the user here
        }
    };

    const handleLongPress = (id: string) => {
        const task = tasks.find(t => t.id === id);
        if (task) {
            setSelectedTask(task);
            setIsMenuVisible(true);

            // Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        }
    };
    const triggerEditTask = () => {
        if (!selectedTask) return
        setVisible(true)
        setNewTaskCategory(selectedTask.category)
        setNewTaskTitle(selectedTask.text)
    }
    const filteredTasks = tasks.filter(task => {
        const dateMatch = task.createdAt === selectedDate;

        const categoryMatch = catText === 'ALL' || task.category === catText;

        return dateMatch && categoryMatch;
    });
    const handleEditTask = async () => {
        if (!selectedTask || newTaskTitle.trim() === "") return;
        const updatedTasks = tasks.map((task) =>
            task.id === selectedTask.id
                ? { ...task, text: newTaskTitle, category: newTaskCategory }
                : task
        );

        setTasks(updatedTasks);


        try {
            await saveItem(STORAGE_KEYS.TASKS, updatedTasks);
            setVisible(false);
            setSelectedTask(null);
            setNewTaskTitle("");
            setIsMenuVisible(false)
        } catch (error) {
            console.error("Error saving the edited task:", error);
            // Optional: Alert user if the save failed
        }
    };
    const ListHeader = () => (
        <View>
            <Header />
            <View className="mb-8">

                <View className="flex-row items-center gap-1">
                    <Text className="text-2xl font-extrabold tracking-tight"
                        style={{ color: COLORS.textPrimary }}
                    >
                        {greeting},
                    </Text>
                    <Text className="text-4xl font-extrabold tracking-tight"
                        style={{ color: COLORS.textPrimary }}
                    >
                        Olanrewaju.
                    </Text>
                </View>
                <View className="gap-6 mt-2">
                    <DateCard
                        selectedDate={selectedDate}
                        setSelectedDate={(newVal) => {
                            setSelectedDate(newVal)
                            saveItem(STORAGE_KEYS.DATE_VAL, newVal)
                        }}
                    />
                    <View
                        className="flex-row items-center justify-between p-1 rounded-2xl border"
                        style={{
                            backgroundColor: `${COLORS.textPrimary}0D`, // 5% opacity hex hack
                            borderColor: `${COLORS.textPrimary}1A`  // 10% opacity hex hack
                        }}
                    >
                        {CATEGORIES.map((cat) => {
                            const isActive = catText === cat;
                            return (
                                <TouchableOpacity
                                    key={cat}
                                    onPress={
                                        () => {
                                            setCatText(cat)
                                            saveItem(STORAGE_KEYS.TASK_CAT, cat)
                                        }}
                                    activeOpacity={0.8}
                                    className="flex-1 py-2.5 rounded-xl items-center justify-center border"
                                    style={{

                                        backgroundColor: isActive ? COLORS.blueAccent : 'transparent',
                                        borderColor: isActive ? `${COLORS.textPrimary}33` : 'transparent',
                                        shadowColor: isActive ? COLORS.blueAccent : 'transparent',
                                        shadowOpacity: isActive ? 0.2 : 0,
                                        shadowRadius: 10,
                                        elevation: isActive ? 2 : 0,
                                    }}
                                >
                                    <Text
                                        className={`text-[11px] font-black tracking-widest ${isActive ? 'text-white' : 'text-gray-500'}`}
                                    >
                                        {cat}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </View>
            </View>
        </View>
    )
    const ListFooter = () => {
        if (filteredTasks.length === 0) return null;
        return (
            <View className="items-center py-10 opacity-30">
                <View
                    className="h-[0.5px] w-8 mb-4"
                    style={{ backgroundColor: COLORS.textPrimary }}
                />

                <Text
                    className="text-[9px] font-black tracking-[3px] uppercase text-center"
                    style={{ color: COLORS.textPrimary }}
                >
                    Hold card for more options
                </Text>
            </View>
        );
    };
    return (
        <View className="flex-1"
            style={{ backgroundColor: COLORS.background }}
        >
            <View className="gap-6 mt-2">
                <FlatList
                    data={filteredTasks}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <TaskCard
                            task={item}
                            onToggle={handleOnToggleCard}
                            onLongPress={handleLongPress}
                        />
                    )}
                    contentContainerStyle={{
                        paddingHorizontal: 20,
                        paddingBottom: 150,
                        paddingTop: 10
                    }}
                    ListEmptyComponent={() => (
                        <View className="items-center justify-center mt-20 opacity-30">
                            <View
                                className="w-20 h-20 rounded-full items-center justify-center border-2 border-dashed mb-4"
                                style={{ borderColor: COLORS.textPrimary }}
                            >
                                <Text style={{ color: COLORS.textPrimary, fontSize: 30 }}>✓</Text>
                            </View>
                            <Text
                                className="text-lg font-medium"
                                style={{ color: COLORS.textPrimary }}
                            >
                                No {catText !== 'ALL' ? catText.toLowerCase() : ''} tasks for today
                            </Text>
                        </View>
                    )}
                    ListHeaderComponent={ListHeader}
                    ListFooterComponent={ListFooter}
                />
                <Button onPress={() => {

                    setSelectedTask(null);
                    setNewTaskTitle('');
                    setNewTaskCategory('WORK');
                    setVisible(true);
                }} />

                <TaskActionModal
                    visible={isMenuVisible}
                    onClose={() => setIsMenuVisible(false)}
                    onDelete={handleDeleteTask}
                    selectedTask={selectedTask}
                    onEdit={triggerEditTask}
                />

                <AddTaskModal
                    visible={visible}
                    onClose={() => setVisible(false)}
                    onAdd={handleAddTask}
                    isEditMode={!!selectedTask}
                    onEdit={handleEditTask}
                    category={newTaskCategory}
                    setCategory={setNewTaskCategory}
                    title={newTaskTitle}
                    setTitle={setNewTaskTitle}
                />
            </View>
        </View >
    )
}
