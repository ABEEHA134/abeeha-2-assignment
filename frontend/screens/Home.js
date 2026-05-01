import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ImageBackground } from 'react-native';
import { auth, db } from '../../backend/firebase';
import { ref, set, get } from 'firebase/database';
import { signOut } from 'firebase/auth';
import styles from '../styles/GlobalStyleSheet';

export default function Home({ navigation }) {

  const user = auth.currentUser;

  const [note, setNote] = useState('');
  const [savedNote, setSavedNote] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const saveData = () => {
    set(ref(db, 'users/' + user.uid), {
      email: user.email,
      note: note
    });

    alert("Saved!");
    loadData();
  };

  const loadData = async () => {
    const snapshot = await get(ref(db, 'users/' + user.uid));

    if (snapshot.exists()) {
      setSavedNote(snapshot.val().note);
    }
  };

  const logout = () => {
    signOut(auth).then(() => {
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    });
  };

  return (
    <ImageBackground
      source={require('../../assets/blue.jpeg')} // 
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <View style={{
        flex: 1,
        backgroundColor: 'rgba(255,255,255,0.3)',
        justifyContent: 'center'
      }}>

        <View style={styles.container}>

          <Text style={styles.title}>Home</Text>

          <Text style={styles.text}>Welcome: {user?.email}</Text>

          {/* INPUT */}
          <TextInput
            style={styles.input}
            placeholder="Enter note"
            value={note}
            onChangeText={setNote}
          />

          {/* SAVE BUTTON */}
          <TouchableOpacity style={styles.button} onPress={saveData}>
            <Text style={styles.buttonText}>Save</Text>
          </TouchableOpacity>

          {/* DISPLAY SAVED NOTE */}
          <Text style={styles.text}>Saved: {savedNote}</Text>

        </View>

        {/* LOGOUT BUTTON */}
        <TouchableOpacity style={styles.button} onPress={logout}>
          <Text style={styles.buttonText}>Logout</Text>
        </TouchableOpacity>

      </View>
    </ImageBackground>
  );
}