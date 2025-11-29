import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Task } from '../App';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
}

export default function TaskItem({ task, onToggle }: TaskItemProps) {
  return (
    <TouchableOpacity 
      style={styles.container}
      onPress={() => onToggle(task.id)}
    >
      <Text 
        style={[
          styles.text,
          task.completed && styles.completedText
        ]}
      >
        {task.text}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 5,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  text: {
    fontSize: 16,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
});