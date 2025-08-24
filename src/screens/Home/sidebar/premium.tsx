import React, { useState } from 'react';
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
};

// Define the data types
type WalkType = {
  id: string;
  type: string;
  price: string;
};

const initialData: WalkType[] = [
  {
    id: '1',
    type: 'Monthly Plan',
    price: '$9.99 / month',
  },
  {
    id: '2',
    type: 'Annual plan',
    price: '$7.99 / month - $95.99 billed annually',
  },
];

const additionalData: WalkType[] = [
  {
    id: '3',
    type: 'Lifetime plan',
    price: 'Limited time offer! $299 one-time charge',
  },
];

const fixedCard: WalkType = {
  id: '4',
  type: 'Subscription Details',
  price: 'By tapping "Join now", you agree to be charged $95.99/year for Atlanta Pet! Premium starting today. Your subscription will continue until cancelled. You may cancel at any time. No refunds.',
};

const App: React.FC = () => {
  const navigation = useNavigation();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleSelectPet = (id: string) => {
    setSelectedId(selectedId === id ? null : id);
  };

  const renderItem = ({ item }: { item: WalkType }) => {
    if (item.id === fixedCard.id) {
      // Render the fixed card without the selection functionality
      return (
        <View style={styles.fixedCardContainer}>
          <Text style={styles.fixedCardText}>{item.price}</Text>
        </View>
      );
    }
    
    // Render the selectable cards
    return (
      <TouchableOpacity
        style={[styles.itemContainer, { backgroundColor: selectedId === item.id ? colors.secondary : '#fff' }]}
        onPress={() => handleSelectPet(item.id)}
      >
        <View style={styles.itemTextContainer}>
          <Text style={styles.itemType}>{item.type}</Text>
          <Text style={styles.itemPrice}>{item.price}</Text>
        </View>
        <Icon
          name={selectedId === item.id ? 'check-box' : 'check-box-outline-blank'}
          size={wp('7%')}
          color={colors.textPrimary}
          style={styles.selectIcon}
        />
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Background Image */}
      <Image
        source={require('/Users/mac/Atlantapet/src/assets/images/footprintbg.png')} // Update the path if needed
        style={styles.backgroundImage}
      />

      <View style={styles.overlay}>
        {/* Header with Swiper */}
        <ImageBackground source={require('/Users/mac/Atlantapet/src/assets/images/footprintbg.png')} resizeMode="cover" style={styles.header}>
          <Swiper style={styles.swiper} showsPagination loop autoplay={true}>
            <View style={styles.slide}>
              <Text style={styles.headerText}>Atlanta Pet Transport</Text>
              <Text style={styles.slideDescription}>We provide premium dog walking services tailored to your pet's needs.</Text>
            </View>
            <View style={styles.slide}>
              <Image source={require('/Users/mac/Atlantapet/src/assets/images/3d.png')} style={styles.cardImage} />
              <Text style={styles.headerText}>Easy Booking</Text>
              <Text style={styles.slideDescription}>Book a walk with just a few taps. Convenient and hassle-free.</Text>
            </View>
            <View style={styles.slide}>
              <Text style={styles.headerText}>Flexible Plans</Text>
              <Text style={styles.slideDescription}>Choose from monthly, annual, or lifetime plans that suit your needs.</Text>
            </View>
          </Swiper>
        </ImageBackground>
        
        {/* FlatList and Other Content */}
        <View style={styles.buttonsContainer}>
          <FlatList
            data={initialData.concat(additionalData).concat([fixedCard])}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.list}
            style={styles.optionsList}
          />
        </View>
        <View style={styles.paymentContainer}>
          <TouchableOpacity style={styles.paymentButton} onPress={() => navigation.navigate('Payment' as never)}>
            <Text style={styles.paymentButtonText}>Go to Payment</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
    resizeMode: 'cover',
  },
  overlay: {
    flex: 1,
    zIndex: 1,
  },
  header: {
    flex: 1,
  },
  headerText: {
    fontSize: hp('3%'),
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: hp('2%'),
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
  cardImage: {
    width: wp('26%'),
    height: hp('15%'),
    marginBottom: hp('1%'),
    borderRadius: wp('2%'),
  },
  slideDescription: {
    fontSize: hp('1.8%'),
    color: '#fff',
    textAlign: 'center',
    marginHorizontal: wp('5%'),
  },
  list: {
    flexGrow: 1,
    paddingVertical: hp('1%'),
  },
  itemContainer: {
    flexDirection: 'row',
    padding: wp('4%'),
    marginVertical: hp('0.2%'), // Space between items
    borderRadius: wp('1%'),
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#fff',
    zIndex: 1,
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
  buttonsContainer: {
    flex: 1,
  },
  optionsList: {
    flexGrow: 1, // Ensure the FlatList takes up available space
    paddingBottom: hp('2%'),
  },
  selectIcon: {
    marginLeft: wp('2%'),
  },
  paymentContainer: {
    padding: wp('4%'),
    // backgroundColor: colors.primary,
  },
  paymentButton: {
    padding: wp('4%'),
    backgroundColor: '#fff',
    borderRadius: wp('8%'),
    alignItems: 'center',
    marginHorizontal: wp('12%'),

  },
  paymentButtonText: {
    fontSize: hp('2%'),
    color:"darkgreen",

  },
  fixedCardContainer: {
    padding: wp('4%'),
    marginVertical: hp('1%'), // Space between items
    borderRadius: wp('2%'),
    backgroundColor: colors.fixedCardBackground,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  fixedCardText: {
    fontSize: hp('2%'),
    color: colors.textSecondary,
    textAlign: 'center',
  },
});

export default App;
