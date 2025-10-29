import { yupResolver } from "@hookform/resolvers/yup";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Alert, StyleSheet, Text, View } from "react-native";
import * as yup from "yup";
import TaskForm from "../../../components/TaskForm";
import { TaskFormData, TaskPriority } from "../../../types";
import { useTasks } from "../../../hooks/useTasks";

// Schema tương tự Add
const schema = yup.object().shape({
  name: yup
    .string()
    .required("Tên công việc là bắt buộc")
    .min(3, "Tên phải có ít nhất 3 ký tự"),
  priority: yup
    .mixed<TaskPriority>()
    .oneOf(Object.values(TaskPriority))
    .required(),
  description: yup.string().optional().nullable(),
});

export default function EditTaskScreen() {
  const router = useRouter();
  const { updateTask } = useTasks();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Lấy dữ liệu được truyền từ TaskListItem
  const params = useLocalSearchParams() as unknown as TaskFormData & {
    id: string;
  };

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TaskFormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: params.name || "",
      priority: params.priority || TaskPriority.MEDIUM,
      description: params.description || "",
    },
  });

  // Xử lý submit form
  const onSubmit = async (data: TaskFormData) => {
    try {
      setIsSubmitting(true);
      const taskId = parseInt(params.id);
      const updatedTask = await updateTask(taskId, data);
      
      if (updatedTask) {
        Alert.alert("Thành công", "Cập nhật công việc thành công!", [
          {
            text: "OK",
            onPress: () => router.back(),
          },
        ]);
      } else {
        Alert.alert("Lỗi", "Không thể cập nhật công việc");
      }
    } catch (error) {
      Alert.alert("Lỗi", "Có lỗi xảy ra khi cập nhật công việc");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!params.id) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Không tìm thấy công việc.</Text>
      </View>
    );
  }

  if (isSubmitting) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Đang cập nhật công việc...</Text>
      </View>
    );
  }

  return (
    <TaskForm 
      control={control} 
      errors={errors} 
      onSubmit={handleSubmit(onSubmit)} 
      isEdit 
    />
  );
}

const styles = StyleSheet.create({
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  errorText: {
    fontSize: 18,
    color: "red",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  loadingText: {
    fontSize: 18,
    color: "#666",
  },
});
