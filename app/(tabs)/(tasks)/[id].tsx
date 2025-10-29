// app/(tabs)/(tasks)/[id].tsx
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useTaskService } from "../../../hooks/useTaskService";
import { Task } from "../../../types";
import { getPriorityDisplayName, getStatusColor, getStatusDisplayName } from "../../../utils/TaskUtils";

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const taskService = useTaskService();
  
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadTask = async () => {
      if (!id) {
        setError("Không tìm thấy ID công việc");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const taskId = parseInt(id);
        const fetchedTask = await taskService.getTaskById(taskId);
        setTask(fetchedTask);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Không thể tải thông tin công việc");
      } finally {
        setLoading(false);
      }
    };

    loadTask();
  }, [id, taskService]);

  const handleRetry = () => {
    setError(null);
    setLoading(true);
    // Reload task
    const loadTask = async () => {
      try {
        const taskId = parseInt(id!);
        const fetchedTask = await taskService.getTaskById(taskId);
        setTask(fetchedTask);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Không thể tải thông tin công việc");
      } finally {
        setLoading(false);
      }
    };
    loadTask();
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContainer}>
          <Text style={styles.loadingText}>Đang tải...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
            <Text style={styles.retryButtonText}>Thử lại</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (!task) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>Không tìm thấy công việc.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{task.name}</Text>

        <View style={styles.detailItem}>
          <Text style={styles.label}>Trạng thái:</Text>
          <Text
            style={[
              styles.value,
              { color: getStatusColor(task.status) },
            ]}
          >
            {getStatusDisplayName(task.status)}
          </Text>
        </View>

        <View style={styles.detailItem}>
          <Text style={styles.label}>Độ ưu tiên:</Text>
          <Text style={styles.value}>{getPriorityDisplayName(task.priority)}</Text>
        </View>

        <View style={styles.descriptionContainer}>
          <Text style={styles.label}>Mô tả:</Text>
          <Text style={styles.descriptionText}>
            {task.description || "Không có mô tả"}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  loadingText: {
    fontSize: 18,
    color: "#666",
  },
  errorText: {
    fontSize: 16,
    color: "red",
    textAlign: "center",
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    color: "white",
    fontWeight: "bold",
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#111",
  },
  detailItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  label: {
    fontSize: 16,
    color: "#555",
    fontWeight: "500",
  },
  value: {
    fontSize: 16,
    fontWeight: "600",
  },
  descriptionContainer: {
    marginTop: 20,
  },
  descriptionText: {
    fontSize: 15,
    color: "#333",
    lineHeight: 22,
    marginTop: 8,
  },
});
