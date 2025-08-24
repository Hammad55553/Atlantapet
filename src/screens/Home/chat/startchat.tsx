import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity, Image } from 'react-native';
import Swiper from 'react-native-swiper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';




const App: React.FC = () => {
    const navigation = useNavigation(); 

    const handleChat = () => {
        navigation.navigate('masg' as never);
      };
  return (
    <View style={styles.container}>
      <ImageBackground source={require('/Users/mac/Atlantapet/src/assets/images/footprintbg.png')} resizeMode="cover" style={styles.header}>
        <Swiper style={styles.swiper} showsPagination loop autoplay={true}>
          <View style={styles.slide}>
            <Text style={styles.headerText}>Book an Atlanta! dog walk</Text>
            <Text>Slide 1</Text>
          </View>
          <View style={styles.slide}>
            <Image source={require('/Users/mac/Atlantapet/src/assets/images/drop.png')} style={styles.cardImage} />
            <Text>Slide 2</Text>
          </View>
          <View style={styles.slide}>
            <Text>Slide 3</Text>
          </View>
        </Swiper>
      </ImageBackground>
      <View style={styles.itemTextContainer}>
        <Icon name="chat" size={30} style={styles.iconStyle} />
        <Text style={styles.itemType}>Vet Chat</Text>
      </View>
      <View style={styles.buttonWrapper}>
        <TouchableOpacity style={styles.itemContainer} onPress={handleChat}>
          <Text style={styles.buttonText}>Chat Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flex: 1,
  },
  headerText: {
    fontSize: 24,
    color: '#fff',
    bottom: 150,
    alignSelf: 'center', // Cover will stretch the image to cover the entire background
  },
  swiper: {
    height: 600, // Increased height
    backgroundColor: 'rgba(0, 0, 0, 0)',
  },
  slide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardImage: {
    width: '14%',
    height: '13%',
    marginBottom: '1%',
    borderRadius: 3,
  },
  list: {
    flexGrow: 1,
    paddingVertical: 16,
  },
  itemContainer: {
    flexDirection: 'row',
    padding: 16,
    paddingHorizontal:40,
    backgroundColor: '#00c853',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center', // Center the text within the button
  },
  itemTextContainer: {
    height: 90,
    backgroundColor: 'lightblue',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 10,
  },
  itemType: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  iconStyle: {
    marginLeft: 10,
    color:'blue'
  },
  buttonWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal:40,
    marginVertical: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  optionsList: {
    maxHeight: 280, // Approximately 3 items, adjust height as needed
  },
});

export default App;
