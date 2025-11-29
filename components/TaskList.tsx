import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import TaskItem from './TaskIntem';
//import { Task } from '../hooks/useTodos';
import { Task } from '../hooks/useTodos';

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
}

export default function TaskList({ tasks, onToggleTask }: TaskListProps) {
  return (
    <View style={styles.container}>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem task={item} onToggle={onToggleTask} />
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});