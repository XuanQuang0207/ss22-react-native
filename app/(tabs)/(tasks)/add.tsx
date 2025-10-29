// app/(tabs)/(tasks)/add.tsx
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import TaskForm from "../../../components/TaskForm";
import { TaskFormData, TaskPriority } from "../../../types";
import { useTasks } from "../../../hooks/useTasks";

// Định nghĩa schema validation
const schema = yup.object().shape({
  name: yup
    .string()
    .required("Tên công việc là bắt buộc")
    .min(3, "Tên phải có ít nhất 3 ký tự"),
  priority: yup.string().oneOf(Object.values(TaskPriority)).required(),
  description: yup.string().optional(),
});

export default function AddTaskScreen() {
  const router = useRouter();
  const { createTask } = useTasks();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TaskFormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      priority: TaskPriority.MEDIUM,
      description: "",
    },
  });

  // Xử lý submit form
  const onSubmit = async (data: TaskFormData) => {
    try {
      setIsSubmitting(true);
      const newTask = await createTask(data);
      
      if (newTask) {
        Alert.alert("Thành công", "Tạo công việc mới thành công!", [
          {
            text: "OK",
            onPress: () => router.back(),
          },
        ]);
      } else {
        Alert.alert("Lỗi", "Không thể tạo công việc mới");
      }
    } catch (error) {
      Alert.alert("Lỗi", "Có lỗi xảy ra khi tạo công việc");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitting) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Đang tạo công việc...</Text>
      </View>
    );
  }

  return (
    <TaskForm
      control={control}
      errors={errors}
      onSubmit={handleSubmit(onSubmit)}
    />
  );
}

const styles = StyleSheet.create({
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
