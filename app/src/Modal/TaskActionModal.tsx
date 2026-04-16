import { Modal, Text, TouchableOpacity, View } from "react-native";
import { Task } from "../utils/Storage";

type TaskActionProps = {
    visible: boolean
    onClose?: () => void
    onDelete: (id: string) => void
    onEdit?: () => void
    taskName?: string
    selectedTask: Task | null
}
export const TaskActionModal = ({ visible, onClose, onDelete, onEdit, taskName, selectedTask }: TaskActionProps) => (
    <Modal visible={visible} transparent animationType="fade">
        <View className="flex-1 justify-end bg-black/60">
            <TouchableOpacity className="flex-1" onPress={onClose} />

            <View className="bg-[#161616] p-6 rounded-t-[40px] border-t border-white/10">
                <Text className="text-gray-500 text-[10px] font-black tracking-widest uppercase mb-6 text-center">
                    Managing: {taskName}
                </Text>

                <View className="gap-3">
                    <TouchableOpacity
                        onPress={onEdit}
                        className="flex-row items-center justify-center bg-white/5 p-5 rounded-2xl border border-white/10"
                    >
                        <Text className="text-white font-bold text-base">Edit Objective</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => {
                            if (selectedTask?.id) {
                                onDelete(selectedTask.id);
                                onClose?.();
                            }
                        }}
                        className="flex-row items-center justify-center bg-red-500/10 p-5 rounded-2xl border border-red-500/20"
                    >
                        <Text className="text-red-500 font-bold text-base">Delete Task</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={onClose} className="mt-4 py-2">
                        <Text className="text-gray-400 text-center font-bold text-[10px] tracking-widest uppercase">
                            Cancel
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    </Modal >
);