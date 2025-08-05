import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ImageBackground,
  ScrollView,
  Image,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const backgroundImage = {
  uri: 'https://media.istockphoto.com/id/1160014833/photo/friendship-puppy-with-the-owner-closeup-photo.jpg?s=2048x2048&w=is&k=20&c=s4z0wllH739kPaOnt2ZqTi6fLBGZYkFZTs-rBRDaac0=',
};

export default function HomePage() {
  const [petName, setPetName] = useState('');
  const [species, setSpecies] = useState('');
  const [age, setAge] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [imageUri, setImageUri] = useState(null);
  const [internetData, setInternetData] = useState(null);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      alert('Permission to access gallery is required!');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleSubmit = () => {
    if (!petName.trim() || !symptoms.trim()) {
      alert('Please fill in the required fields.');
      return;
    }

    // Simulate fetching data from the internet
    setTimeout(() => {
      setInternetData({
        message: `Data fetched for ${petName} showing symptoms of ${symptoms}. (Example placeholder data)`
      });
    }, 1000);

    // Reset form
    setPetName('');
    setSpecies('');
    setAge('');
    setSymptoms('');
    setImageUri(null);
  };

  return (
    <ImageBackground source={backgroundImage} style={styles.background} resizeMode="cover">
      <View style={styles.mainContainer}>

        <View style={styles.tabBar}>
          <TouchableOpacity style={styles.tabItem}>
            <Ionicons name="home" size={24} color="#fff" />
            <Text style={styles.tabText}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tabItem}>
            <Ionicons name="search" size={24} color="#fff" />
            <Text style={styles.tabText}>Search</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tabItem}>
            <Ionicons name="add-circle" size={24} color="#fff" />
            <Text style={styles.tabText}>Add</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tabItem}>
            <Ionicons name="notifications-outline" size={24} color="#fff" />
            <Text style={styles.tabText}>Alerts</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tabItem}>
            <Ionicons name="person-outline" size={24} color="#fff" />
            <Text style={styles.tabText}>Profile</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.title}>Welcome to PetCare!</Text>

          <View style={styles.formCard}>
            <View style={styles.inputRow}>
              <Ionicons name="paw-outline" size={20} color="#333" style={styles.icon} />
              <TextInput
                placeholder="Pet Name"
                value={petName}
                onChangeText={setPetName}
                style={styles.input}
                placeholderTextColor="#333"
              />
            </View>

            <View style={styles.inputRow}>
              <Ionicons name="paw" size={20} color="#333" style={styles.icon} />
              <TextInput
                placeholder="Species"
                value={species}
                onChangeText={setSpecies}
                style={styles.input}
                placeholderTextColor="#333"
              />
            </View>


            <TouchableOpacity style={styles.uploadButton} onPress={pickImage}>
              <Ionicons name="image-outline" size={20} color="#fff" />
              <Text style={styles.uploadText}>Upload Image</Text>
            </TouchableOpacity>

            {imageUri && (
              <Image source={{ uri: imageUri }} style={styles.previewImage} />
            )}

            <TouchableOpacity style={styles.addButton} onPress={handleSubmit}>
              <Text style={styles.buttonText}>Submit</Text>
            </TouchableOpacity>
          </View>

          {internetData && (
            <View style={styles.internetDataBox}>
              <Text style={styles.petName}>{internetData.message}</Text>
            </View>
          )}
        </ScrollView>

      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  mainContainer: {
    flex: 1,
  },
  container: {
    padding: 20,
    paddingBottom: 100,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
    textShadowColor: 'black',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
    marginTop: 20,
  },
  formCard: {
    backgroundColor: 'rgba(255,255,255,0.85)',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5DC',
    borderRadius: 8,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    padding: 10,
    color: '#333',
  },
  addButton: {
    backgroundColor: '#8B9467',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#666',
    padding: 10,
    borderRadius: 8,
    justifyContent: 'center',
    marginTop: 10,
  },
  uploadText: {
    color: '#fff',
    marginLeft: 8,
  },
  previewImage: {
    width: '100%',
    height: 150,
    borderRadius: 10,
    marginTop: 10,
  },
  internetDataBox: {
    backgroundColor: 'rgba(255,255,255,0.85)',
    padding: 15,
    borderRadius: 8,
  },
  petName: {
    color: '#333',
    fontSize: 16,
  },
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.2)',
  },
  tabItem: {
    alignItems: 'center',
    padding: 5,
  },
  tabText: {
    color: '#fff',
    fontSize: 12,
    marginTop: 3,
  },
});

