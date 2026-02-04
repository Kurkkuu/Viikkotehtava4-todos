import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Task } from '../types/task';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle }) => {
  return (
    <TouchableOpacity
      onPress={() => onToggle(task.id)}
      style={[styles.container, task.isDone && styles.doneContainer]}
      activeOpacity={0.7}
    >
      <Text style={[styles.text, task.isDone && styles.doneText]}>
        {task.text}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    backgroundColor: '#ffffff',
  },
  doneContainer: {
    backgroundColor: '#ffffff',
  },
  text: {
    fontSize: 16,
    color: '#000000',
  },
  doneText: {
    textDecorationLine: 'line-through',
    color: '#000000',
  },
});