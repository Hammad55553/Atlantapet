import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Modal,
  FlatList,
  ListRenderItem,
  useColorScheme,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

interface WalkType {
  id: string;
  type: string;
  price: string;
  image: any; // or specify the exact type for the image if you have it
}

const data: WalkType[] = [
  {
    id: '1',
    type: 'Husky',
    price: 'est. $17.99',
    image: require('/Users/mac/Atlantapet/src/assets/images/dog.png'),
  },
  {
    id: '2',
    type: 'French Bulldog',
    price: 'est. $22.99',
    image: require('/Users/mac/Atlantapet/src/assets/images/french-bulldog.png'),
  },
  {
    id: '3',
    type: 'Yorkie',
    price: 'est. $32.99',
    image: require('/Users/mac/Atlantapet/src/assets/images/Yorkie.png'),
  },
  {
    id: '4',
    type: 'Pomeranian',
    price: 'est. $32.99',
    image: require('/Users/mac/Atlantapet/src/assets/images/Pomeranian.png'),
  },
  {
    id: '5',
    type: 'Pitbull',
    price: 'est. $32.99',
    image: require('/Users/mac/Atlantapet/src/assets/images/Pitbull.png'),
  },
];

const MyScheduleScreen = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const navigation = useNavigation();
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';

  const handlePress = () => {
    setModalVisible(false); // Close the modal
    navigation.navigate('selectpet' as never); // Navigate to the next screen
  };

  const renderItem: ListRenderItem<WalkType> = ({ item }) => (
    <TouchableOpacity style={[styles.card, isDarkMode ? styles.cardDark : styles.cardLight]} onPress={handlePress}>
      <Image source={item.image} style={styles.cardImage} />
      <Text style={[styles.cardTitle, isDarkMode ? styles.textDark : styles.textLight]}>{item.type}</Text>
      <Text style={[styles.cardPrice, isDarkMode ? styles.textDark : styles.textLight]}>{item.price}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, isDarkMode ? styles.containerDark : styles.containerLight]}>
      <View style={styles.content}>
        <Icon name="calendar-remove-outline" size={wp('25%')} color={isDarkMode ? "#BAB8B8" : "#000"} style={styles.icon} />
        <Text style={[styles.message, isDarkMode ? styles.textDark : styles.textLight]}>No upcoming services</Text>
        <TouchableOpacity style={[styles.button, isDarkMode ? styles.buttonDark : styles.buttonLight]} onPress={() => setModalVisible(true)}>
          <Text style={styles.buttonText}>Book Now</Text>
        </TouchableOpacity>
      </View>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={[styles.modalContent, isDarkMode ? styles.modalContentDark : styles.modalContentLight]}>
            <Text style={[styles.modalTitle, isDarkMode ? styles.textDark : styles.textLight]}>Select a Service</Text>
            <FlatList
              data={data}
              renderItem={renderItem}
              keyExtractor={(item) => item.id}
            />
            <TouchableOpacity style={[styles.closeButton, isDarkMode ? styles.buttonDark : styles.buttonLight]} onPress={() => setModalVisible(false)}>
              <Text style={styles.buttonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerLight: {
    backgroundColor: '#fff',
  },
  containerDark: {
    backgroundColor: '#000',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    marginBottom: hp('2.5%'),
  },
  message: {
    fontSize: wp('4.5%'),
    marginBottom: hp('2.5%'),
  },
  button: {
    paddingVertical: hp('1.5%'),
    paddingHorizontal: wp('10%'),
    borderRadius: wp('1.5%'),
  },
  buttonLight: {
    backgroundColor: '#00C389',
  },
  buttonDark: {
    backgroundColor: '#333',
  },
  buttonText: {
    color: '#fff',
    fontSize: wp('4%'),
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: wp('80%'),
    padding: wp('5%'),
    borderRadius: wp('2.5%'),
    alignItems: 'center',
  },
  modalContentLight: {
    backgroundColor: '#fff',
  },
  modalContentDark: {
    backgroundColor: '#333',
  },
  modalTitle: {
    fontSize: wp('5%'),
    marginBottom: hp('2.5%'),
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp('1%'),
    padding: wp('2.5%'),
    borderRadius: wp('1.5%'),
  },
  cardLight: {
    backgroundColor: '#f9f9f9',
  },
  cardDark: {
    backgroundColor: '#444',
  },
  cardImage: {
    width: wp('12.5%'),
    height: wp('12.5%'),
    marginRight: wp('2.5%'),
  },
  cardTitle: {
    fontSize: wp('4%'),
  },
  cardPrice: {
    fontSize: wp('3.5%'),
  },
  textLight: {
    color: '#000',
  },
  textDark: {
    color: '#fff',
  },
  closeButton: {
    marginTop: hp('2.5%'),
    paddingVertical: hp('1.5%'),
    paddingHorizontal: wp('5%'),
    borderRadius: wp('1.5%'),
  },
});

export default MyScheduleScreen;
