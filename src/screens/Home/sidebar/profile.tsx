import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, TextInput, Pressable, Modal, useColorScheme } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';

interface Pet {
  id: number;
  name: string;
  image: any; // Adjust type if needed
}

interface Contact {
  type: 'name' | 'phone' | 'email';
  value: string;
}

const ProfileScreen = () => {
  const [pets, setPets] = useState<Pet[]>([
    { id: 1, name: 'Husky', image: require('/Users/mac/Atlantapet/src/assets/images/dog.png') },
    { id: 2, name: 'Husky', image: require('/Users/mac/Atlantapet/src/assets/images/dog.png') },
  ]);
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const [newName, setNewName] = useState('');

  // Contact details states
  const [isEditing, setIsEditing] = useState(false);
  const [contactDetails, setContactDetails] = useState({
    name: 'Hammad Aslam',
    phone: '+1234567890',
    email: 'abc@example.com',
  });

  const addPet = () => {
    const newPet = { id: pets.length + 1, name: 'New Pet', image: require('/Users/mac/Atlantapet/src/assets/images/dog.png') };
    setPets([...pets, newPet]);
  };

  const removePet = (id: number) => {
    setPets(pets.filter(pet => pet.id !== id));
    setModalVisible(false);
  };

  const updatePetName = () => {
    if (selectedPet) {
      setPets(pets.map(pet => pet.id === selectedPet.id ? { ...pet, name: newName } : pet));
      setModalVisible(false);
      setNewName('');
    }
  };

  const handlecontact = () => {
    navigation.navigate('contact' as never);
  };

  const handleContactChange = (type: 'name' | 'phone' | 'email', value: string) => {
    setContactDetails(prevState => ({
      ...prevState,
      [type]: value,
    }));
  };

  const saveContactChanges = () => {
    // Logic to save changes can be added here
    setIsEditing(false);
  };

  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';

  return (
    <ScrollView style={[styles.container, { backgroundColor: isDarkMode ? '#1c1c1e' : '#fff' }]}>
      {/* Pet Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={[styles.centeredView, { backgroundColor: isDarkMode ? '#000000aa' : '#000000aa' }]}>
          <View style={[styles.modalView, { backgroundColor: isDarkMode ? '#2c2c2e' : '#fff' }]}>
            <Text style={[styles.modalText, { color: isDarkMode ? '#fff' : '#000' }]}>Edit Pet Name</Text>
            <TextInput
              style={[styles.input, { borderColor: isDarkMode ? '#555' : '#ccc', color: isDarkMode ? '#fff' : '#000' }]}
              placeholder="Enter new name"
              placeholderTextColor={isDarkMode ? '#888' : '#888'}
              value={newName}
              onChangeText={setNewName}
            />
            <Pressable
              style={[styles.button, styles.buttonUpdate, { backgroundColor: isDarkMode ? '#4CAF50' : '#4CAF50' }]}
              onPress={updatePetName}
            >
              <Text style={styles.textStyle}>Update</Text>
            </Pressable>
            <Pressable
              style={[styles.button, styles.buttonClose, { backgroundColor: isDarkMode ? '#2196F3' : '#2196F3' }]}
              onPress={() => selectedPet && removePet(selectedPet.id)}
            >
              <Text style={styles.textStyle}>Remove</Text>
            </Pressable>
            <Pressable
              style={[styles.button, styles.buttonCancel, { backgroundColor: isDarkMode ? '#f44336' : '#f44336' }]}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.textStyle}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: isDarkMode ? '#fff' : '#000' }]}>My Profile</Text>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => setIsEditing(prevState => !prevState)}
        >
          <Icon name="pencil-outline" size={20} color={isDarkMode ? '#fff' : '#000'} />
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: isDarkMode ? '#4CAF50' : '#4CAF50' }]}>Contact details</Text>
        <View style={[styles.card, { backgroundColor: isDarkMode ? '#333' : '#f9f9f9' }]}>
          <View style={styles.row}>
            <Icon name="person-outline" size={20} color={isDarkMode ? '#fff' : '#000'} />
            {isEditing ? (
              <TextInput
                style={[styles.input, { borderColor: isDarkMode ? '#555' : '#ccc', color: isDarkMode ? '#fff' : '#000' }]}
                value={contactDetails.name}
                onChangeText={(text) => handleContactChange('name', text)}
                placeholderTextColor={isDarkMode ? '#888' : '#888'}
              />
            ) : (
              <Text style={[styles.rowText, { color: isDarkMode ? '#fff' : '#000' }]}>{contactDetails.name}</Text>
            )}
          </View>
        </View>
        <View style={[styles.card, { backgroundColor: isDarkMode ? '#333' : '#f9f9f9' }]}>
          <View style={styles.row}>
            <Icon name="call-outline" size={20} color={isDarkMode ? '#fff' : '#000'} />
            {isEditing ? (
              <TextInput
                style={[styles.input, { borderColor: isDarkMode ? '#555' : '#ccc', color: isDarkMode ? '#fff' : '#000' }]}
                value={contactDetails.phone}
                onChangeText={(text) => handleContactChange('phone', text)}
                placeholderTextColor={isDarkMode ? '#888' : '#888'}
              />
            ) : (
              <Text style={[styles.rowText, { color: isDarkMode ? '#fff' : '#000' }]}>{contactDetails.phone}</Text>
            )}
          </View>
        </View>
        <View style={[styles.card, { backgroundColor: isDarkMode ? '#333' : '#f9f9f9' }]}>
          <View style={styles.row}>
            <Icon name="mail-outline" size={20} color={isDarkMode ? '#fff' : '#000'} />
            {isEditing ? (
              <TextInput
                style={[styles.input, { borderColor: isDarkMode ? '#555' : '#ccc', color: isDarkMode ? '#fff' : '#000' }]}
                value={contactDetails.email}
                onChangeText={(text) => handleContactChange('email', text)}
                placeholderTextColor={isDarkMode ? '#888' : '#888'}
              />
            ) : (
              <Text style={[styles.rowText, { color: isDarkMode ? '#fff' : '#000' }]}>{contactDetails.email}</Text>
            )}
          </View>
        </View>
        {isEditing && (
          <Pressable style={[styles.buttonUpdate, { backgroundColor: isDarkMode ? '#4CAF50' : '#4CAF50' }]} onPress={saveContactChanges}>
            <Text style={styles.textStyle}>Save Changes</Text>
          </Pressable>
        )}
        <View style={[styles.card, { backgroundColor: isDarkMode ? '#333' : '#f9f9f9' }]}>
          <TouchableOpacity style={styles.row} onPress={handlecontact}>
            <Icon name="home-outline" size={20} color={isDarkMode ? '#fff' : '#000'} />
            <Text style={[styles.rowText, { color: isDarkMode ? '#fff' : '#000' }]}>Manage Trusted Contacts</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: isDarkMode ? '#4CAF50' : '#4CAF50' }]}>My pets</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.petContainer}>
            {pets.map((pet) => (
              <TouchableOpacity
                key={pet.id}
                style={styles.pet}
                onLongPress={() => {
                  setSelectedPet(pet);
                  setNewName(pet.name);
                  setModalVisible(true);
                }}
              >
                <Image source={pet.image} style={styles.petImage} />
                <Text style={[styles.petName, { color: isDarkMode ? '#fff' : '#000' }]}>{pet.name}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={[styles.addPet, { backgroundColor: isDarkMode ? '#1DB954' : '#1DB954' }]} onPress={addPet}>
              <Icon name="add-outline" size={40} color="#fff" />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: isDarkMode ? '#4CAF50' : '#4CAF50' }]}>Vet information</Text>
        <View style={[styles.card, { backgroundColor: isDarkMode ? '#333' : '#f9f9f9' }]}>
          <TouchableOpacity style={styles.row}>
            <Icon name="medkit-outline" size={20} color={isDarkMode ? '#fff' : '#000'} />
            <Text style={[styles.rowText, { color: isDarkMode ? '#fff' : '#000' }]}>Vet name</Text>
          </TouchableOpacity>
        </View>
        <View style={[styles.card, { backgroundColor: isDarkMode ? '#333' : '#f9f9f9' }]}>
          <TouchableOpacity style={styles.row}>
            <Icon name="call-outline" size={20} color={isDarkMode ? '#fff' : '#000'} />
            <Text style={[styles.rowText, { color: isDarkMode ? '#fff' : '#000' }]}> (xxx) xxx-xxxx</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: wp('4%'),
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: wp('5%'),
    fontWeight: 'bold',
  },
  editButton: {
    padding: wp('2%'),
  },
  section: {
    padding: wp('4%'),
    // borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  sectionTitle: {
    color: '#4CAF50',
    fontSize: wp('4%'),
    marginBottom: hp('2%'),
  },
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: wp('2%'),
    padding: wp('4%'),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    marginBottom: hp('2%'),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowText: {
    marginLeft: wp('2%'),
    fontSize: wp('4%'),
  },
  petContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pet: {
    alignItems: 'center',
    marginRight: wp('3%'),
  },
  petImage: {
    width: wp('12%'),
    height: wp('12%'),
    borderRadius: wp('6%'),
  },
  petName: {
    marginTop: hp('1%'),
    fontSize: wp('4%'),
  },
  addPet: {
    width: wp('12%'),
    height: wp('12%'),
    borderRadius: wp('6%'),
    backgroundColor: '#1DB954',
    justifyContent: 'center',
    alignItems: 'center',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    margin: wp('5%'),
    backgroundColor: '#fff',
    borderRadius: wp('5%'),
    padding: wp('5%'),
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: wp('2%'),
    padding: wp('2%'),
    elevation: 2,
    marginTop: hp('2%'),
  },
  buttonUpdate: {
    backgroundColor: '#4CAF50',
    paddingVertical: hp('1.5%'),
    borderRadius: wp('3%'),
  },
  buttonClose: {
    backgroundColor: '#2196F3',
  },
  buttonCancel: {
    backgroundColor: '#f44336',
  },
  textStyle: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: wp('4%'),
  },
  modalText: {
    marginBottom: hp('2%'),
    textAlign: 'center',
    fontSize: wp('4%'),
  },
  input: {
    height: hp('6%'),
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: wp('2%'),
    width: '100%',
    marginBottom: hp('2%'),
    paddingLeft: wp('2%'),
    fontSize: wp('4%'),
  },
});

export default ProfileScreen;
