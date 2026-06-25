import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, Button, SafeAreaView, StatusBar, Alert } from 'react-native';

import { saveUserName, getUserName, saveUserBudget, getUserBudget } from './src/storage/storage';

export default function App() {
  // States
  const [name, setName] = useState<string>('');
  const [budget, setBudget] = useState<string>('');
  const [savedName, setSavedName] = useState<string>('');
  const [savedBudget, setSavedBudget] = useState<string>('');

  useEffect(() => {
    const localName = getUserName();
    const localBudget = getUserBudget();

    setSavedName(localName);
    setSavedBudget(localBudget);
  }, []);

  
  const handleSave = () => {
    if (!name.trim() || !budget.trim()) {
      Alert.alert('Error', 'Bhai, Name aur Budget dono daalo!');
      return;
    }

    saveUserName(name.trim());
    saveUserBudget(budget.trim());

    
    setSavedName(name.trim());
    setSavedBudget(budget.trim());

  
    setName('');
    setBudget('');
    
    Alert.alert('Success', 'Data MMKV mein save ho gaya!');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
      
      <Text style={styles.title}>💰 Expense Tracker</Text>

      <View style={styles.card}>
        <Text style={styles.welcomeText}>
          Welcome, {savedName ? savedName : 'New User'}!
        </Text>
        <Text style={styles.budgetText}>
          Your Monthly Budget: <Text style={styles.currency}>₹{savedBudget ? savedBudget : '0'}</Text>
        </Text>
      </View>

    
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Update Profile Info:</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          placeholderTextColor="#999"
          value={name}
          onChangeText={setName}
        />
        
        <TextInput
          style={styles.input}
          placeholder="Enter monthly budget"
          placeholderTextColor="#999"
          value={budget}
          keyboardType="numeric"
          onChangeText={setBudget}
        />
        
        <Button title="Save Preferences" onPress={handleSave} color="#4CAF50" />
      </View>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#111',
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    elevation: 4,
    marginBottom: 25,
    borderLeftWidth: 5,
    borderLeftColor: '#4CAF50',
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  budgetText: {
    fontSize: 16,
    color: '#666',
    marginTop: 8,
  },
  currency: {
    fontWeight: 'bold',
    color: '#4CAF50',
    fontSize: 18,
  },
  inputContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    elevation: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
    color: '#333',
    backgroundColor: '#fafafa',
  },
});