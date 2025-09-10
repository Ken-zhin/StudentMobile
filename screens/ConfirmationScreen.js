import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ConfirmationScreen({ route, navigation }) {
  const { student } = route.params;

  return (
    <View style={styles.container}>
      <Text>Student ID: {student.student_id}</Text>
      <Text>Full Name: {student.full_name}</Text>
      <Text>Course: {student.course}</Text>
      <Text>Year Level: {student.year_level}</Text>

      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
});