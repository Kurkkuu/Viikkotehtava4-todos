import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { TaskList } from '../src/components/TaskList';
import { useTasks } from '../src/hooks/useTasks';

export default function App() {
  const [inputText, setInputText] = useState('');
  const { tasks, isLoading, addTask, toggleTask } = useTasks();

  const handleAddTask = () => {
    if (inputText.trim().length === 0) return;
    addTask(inputText);
    setInputText('');
  };

  if (isLoading) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'android' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Todo list</Text>
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Enter task"
            value={inputText}
            onChangeText={setInputText}
            onSubmitEditing={handleAddTask}
            returnKeyType="done"
            autoCorrect={false}
          />
          <TouchableOpacity
            onPress={handleAddTask}
            disabled={inputText.trim().length === 0}
            style={[
              styles.saveButton,
              inputText.trim().length === 0 && styles.saveButtonDisabled,
            ]}
          >
            <Text
              style={[
                styles.saveButtonText,
                inputText.trim().length === 0 && styles.saveButtonTextDisabled,
              ]}
            >
              Save
            </Text>
          </TouchableOpacity>
        </View>

        <TaskList tasks={tasks} onToggleTask={toggleTask} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 10,
    alignItems: 'center'
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
    color: '#000000',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    gap: 12,
  },
  input: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  saveButton: {
    
  },
  saveButtonDisabled: {
   
  },
  saveButtonText: {
    color: '#3e82ff',
    fontSize: 16,
    fontWeight: '500',
  },
  saveButtonTextDisabled: {
    color: '#999999',
  },
});