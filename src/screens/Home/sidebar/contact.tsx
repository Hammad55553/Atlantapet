import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Alert } from 'react-native';
import Contacts from 'react-native-contacts';

const ContactsScreen = () => {
  const [contacts, setContacts] = useState<Contacts.Contact[]>([]);

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        // Request permission on iOS
        const permission = await Contacts.requestPermission();
        if (permission === 'authorized') {
          loadContacts();
        } else {
          Alert.alert("Permission denied", "You need to grant permission to access contacts.");
        }
      } catch (error) {
        Alert.alert("Error", "An error occurred while requesting permissions.");
      }
    };

    const loadContacts = async () => {
      try {
        const allContacts = await Contacts.getAll();
        setContacts(allContacts);
      } catch (e) {
        const error = e as Error;
        Alert.alert("Error", error.message);
      }
    };

    fetchContacts();
  }, []);

  const renderContact = ({ item }: { item: Contacts.Contact }) => (
    <View style={{ padding: 10, borderBottomWidth: 1 }}>
      <Text>Name: {item.displayName}</Text>
      <Text>Phone: {item.phoneNumbers[0]?.number}</Text>
    </View>
  );

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={contacts}
        keyExtractor={(item) => item.recordID}
        renderItem={renderContact}
      />
    </View>
  );
};

export default ContactsScreen;
