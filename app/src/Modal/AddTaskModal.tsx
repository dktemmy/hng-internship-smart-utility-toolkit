import React from 'react';
import { KeyboardAvoidingView, Modal, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { TaskCategory } from '../utils/Storage';

type AddTaskProps = {
    visible: boolean
    onClose: () => void
    onAdd: () => void
    title: string
    setTitle: (prop: string) => void
    category: TaskCategory
    setCategory: (prop: TaskCategory) => void
    isEditMode: boolean
  
    onEdit: () => void

}

export const AddTaskModal = ({ visible, onClose, onAdd, title, setTitle, category, setCategory, isEditMode, onEdit

}: AddTaskProps) => {


    return (
        <Modal visible={visible} transparent animationType="fade">
            <View className="flex-1 justify-center items-center bg-black/80 px-6">
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    className="w-full max-w-md p-8 rounded-[40px] bg-[#111111] border border-white/10"
                >
                    <View className="flex-row justify-between items-start mb-8">
                        <View>
                            <Text className="text-white text-3xl font-bold">New Objective</Text>
                            <Text className="text-gray-500 text-sm mt-1">Define your next priority.</Text>
                        </View>
                        <View className="bg-white/5 p-3 rounded-2xl">
                            <Text>📋</Text>
                        </View>
                    </View>
                    <Text className="text-gray-500 text-[10px] font-black tracking-widest uppercase mb-3">Task Title</Text>
                    <TextInput
                        placeholder="Enter new task..."
                        placeholderTextColor="#444"
                        value={title}
                        onChangeText={(text) => setTitle(text)}
                        className="bg-black p-5 rounded-3xl text-white border border-white/5 mb-8"
                        style={{ fontSize: 16 }}
                    />
                    <Text className="text-gray-500 text-[10px] font-black tracking-widest uppercase mb-3">Category</Text>
                    <View className="flex-row gap-3 mb-10">
                        {['WORK', 'PERSONAL', 'HEALTH'].map((cat) => (
                            <TouchableOpacity
                                key={cat}
                                onPress={() => setCategory(cat as TaskCategory)}
                                className={`flex-row items-center px-4 py-3 rounded-full border ${category === cat ? 'bg-white border-white' : 'bg-transparent border-white/10'
                                    }`}
                            >
                                <View className={`w-1.5 h-1.5 rounded-full mr-2 ${category === cat ? 'bg-black' : 'bg-blue-400'}`} />
                                <Text className={`text-xs font-bold ${category === cat ? 'text-black' : 'text-white'}`}>
                                    {cat.charAt(0) + cat.slice(1).toLowerCase()}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                    <TouchableOpacity
                        onPress={isEditMode ? onEdit : onAdd}
                        className="bg-blue-600 py-5 rounded-full items-center mb-4 shadow-lg shadow-blue-600/50"
                    >
                        <Text className="text-white font-bold text-lg">{isEditMode ? 'Confirm' : "Add Task"}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={onClose} className="py-2 items-center">
                        <Text className="text-gray-500 font-bold tracking-widest text-[10px] uppercase">Cancel</Text>
                    </TouchableOpacity>
                </KeyboardAvoidingView>
            </View>
        </Modal>
    );
};