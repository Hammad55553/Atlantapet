import React from 'react';
import { View, Text, StyleSheet, ImageBackground, FlatList, TouchableOpacity, Image } from 'react-native';
import Swiper from 'react-native-swiper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

// Define color scheme
const colors = {
  background: '#f5f5f5',
  primary: '#00c853',
  secondary: '#e0f7fa',
  textPrimary: '#000',
  textSecondary: '#666',
  border: '#ddd',
  fixedCardBackground: '#f1f1f1',
  headerText: '#fff',
  buttonText: '#fff',
};

type WalkType = {
  id: string;
  type: string;
  price: string;
  image: any;
};

const initialData: WalkType[] = [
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
];

const additionalData: WalkType[] = [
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

const App: React.FC = () => {
  const navigation = useNavigation(); 

  const renderItem = ({ item }: { item: WalkType }) => (
    <TouchableOpacity style={styles.itemContainer} onPress={handleselectpet}>
      <Image source={item.image} style={styles.itemImage} />
      <View style={styles.itemTextContainer}>
        <Text style={styles.itemType}>{item.type}</Text>
        <Text style={styles.itemPrice}>{item.price}</Text>
      </View>
      <Icon name="chevron-right" size={wp('7%')} color={colors.textPrimary} />
    </TouchableOpacity>
  );

  const handleselectpet = () => {
    navigation.navigate('selectpet' as never);
  };

  return (
    <View style={styles.container}>
      <ImageBackground source={require('/Users/mac/Atlantapet/src/assets/images/footprintbg.png')} resizeMode="cover" style={styles.header}>
        <Swiper style={styles.swiper} showsPagination loop autoplay={true}>
          <View style={styles.slide}>
          <Text style={styles.headerText}>Pet Selling</Text>
            <Image source={require('/Users/mac/Atlantapet/src/assets/images/3d.png')} style={styles.slideImage} />
            <Text style={styles.slideDescription}>Discover our premium pet transport service, ensuring a comfortable and safe journey for your beloved pets. Our specialized team handles everything from pickup to delivery.</Text>
          </View>
          <View style={styles.slide}>
          <Text style={styles.headerText}>Live Tracking</Text>
            <Image source={require('/Users/mac/Atlantapet/src/assets/images/3d.png')} style={styles.slideImage} />
            <Text style={styles.slideDescription}>Stay informed with real-time tracking of your pet’s journey. Our advanced tracking system ensures you can monitor your pet’s location and status throughout the trip.</Text>
          </View>
          <View style={styles.slide}>
          <Text style={styles.headerText}>Secure Payments</Text>
            <Image source={require('/Users/mac/Atlantapet/src/assets/images/3d.png')} style={styles.slideImage} />
            <Text style={styles.slideDescription}>We offer a range of secure payment options to ensure a smooth and worry-free transaction process. Your payment details are protected with the latest encryption technologies.</Text>
          </View>
          <View style={styles.slide}>
          <Text style={styles.headerText}>Safe & Careful Handling</Text>
            <Image source={require('/Users/mac/Atlantapet/src/assets/images/3d.png')} style={styles.slideImage} />
            <Text style={styles.slideDescription}>Our team is dedicated to providing the highest level of care for your pets. We ensure that every pet is treated with love and care, maintaining a safe and comfortable environment throughout the journey.</Text>
          </View>
        </Swiper>
      </ImageBackground>
      <View style={styles.listContainer}>
        <ImageBackground
          source={require('/Users/mac/Atlantapet/src/assets/images/footprintbg.png')}
          style={styles.listBackground}
        >
          <FlatList
            data={initialData.concat(additionalData)}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.list}
            style={styles.optionsList}
          />
        </ImageBackground>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flex: 2,
  },
  headerText: {
    fontSize: hp('3%'),
    color: colors.headerText,
    bottom: hp('6%'),
    alignSelf: 'center',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  swiper: {
    height: hp('50%'),
    backgroundColor: 'rgba(0, 0, 0, 0)',
  },
  slide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp('5%'),
  },
  slideImage: {
    width: wp('30%'),
    height: hp('10%'),
    marginBottom: hp('2%'),
    borderRadius: wp('2%'),
  },
  slideDescription: {
    fontSize: hp('2%'),
    color:"#fff",
    textAlign: 'center',
    marginHorizontal: wp('5%'),
  },
  listContainer: {
    flex: 1,
  },
  listBackground: {
    flex: 1,
    resizeMode: 'cover',
  },
  list: {
    flexGrow: 1,
    paddingVertical: hp('2%'),
  },
  itemContainer: {
    flexDirection: 'row',
    padding: wp('4%'),
    marginBottom: hp('0.5%'),
    backgroundColor: '#fff',
    borderRadius: wp('1%'),
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  itemImage: {
    width: wp('12%'),
    height: wp('12%'),
    marginRight: wp('4%'),
  },
  itemTextContainer: {
    flex: 1,
  },
  itemType: {
    fontSize: hp('2%'),
    fontWeight: 'bold',
  },
  itemPrice: {
    fontSize: hp('1.8%'),
    color: colors.textPrimary,
  },
  optionsList: {
    maxHeight: hp('30%'),
  },
});

export default App;
