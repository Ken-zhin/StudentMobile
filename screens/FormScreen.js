import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

export default function FormScreen({ navigation }) {
  const [student, setStudent] = useState({
    student_id: '',
    full_name: '',
    course: '',
    year_level: '',
  });

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Student ID"
        value={student.student_id}
        onChangeText={(text) => setStudent({ ...student, student_id: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={student.full_name}
        onChangeText={(text) => setStudent({ ...student, full_name: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Course"
        value={student.course}
        onChangeText={(text) => setStudent({ ...student, course: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Year Level"
        keyboardType="numeric"
        value={student.year_level}
        onChangeText={(text) => setStudent({ ...student, year_level: text })}
      />

      <Button
        title="Submit"
        onPress={() => navigation.navigate('Confirmation', { student })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10 },
});
