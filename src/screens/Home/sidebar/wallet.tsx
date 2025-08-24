import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, useColorScheme } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';

// Function to validate card number using Luhn algorithm
const validateCardNumber = (number: string) => {
    
  let sum = 0;
  let shouldDouble = false;
  for (let i = number.length - 1; i >= 0; i--) {
    let digit = parseInt(number.charAt(i), 10);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
};

// Function to validate expiration date
const validateExpDate = (date: string) => {
  const [month, year] = date.split('/').map(num => parseInt(num, 10));
  const now = new Date();
  const expDate = new Date(year + 2000, month - 1);
  return expDate >= now;
};

// Function to validate CVV
const validateCVV = (cvv: string, cardType: string) => {
  return cardType === 'amex' ? cvv.length === 4 : cvv.length === 3;
};

// Function to determine card type
const getCardType = (cardNumber: string) => {
  if (cardNumber.startsWith('4')) return 'visa';
  if (cardNumber.startsWith('5')) return 'mastercard';
  if (cardNumber.startsWith('3')) return 'amex';
  return 'unknown';
};

const PaymentScreen: React.FC = () => {
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';

  const [showCardFields, setShowCardFields] = useState(false);
  const [cards, setCards] = useState<{ cardNumber: string; expDate: string; cvv: string; isPrimary?: boolean }[]>([]);
  const [cardNumber, setCardNumber] = useState('');
  const navigation = useNavigation();
  const [expDate, setExpDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleAddCard = () => {
    setShowCardFields(true);
    setError('');
  };

  const handlepremium = () => {
    navigation.navigate('premium' as never);
  };

  const handleSaveCard = () => {
    const cardType = getCardType(cardNumber);
    if (!validateCardNumber(cardNumber)) {
      setError('Invalid card number');
      return;
    }
    if (!validateCVV(cvv, cardType)) {
      setError('Invalid CVV');
      return;
    }

    setCards([...cards, { cardNumber, expDate, cvv, isPrimary: cards.length === 0 }]);
    setShowCardFields(false);
    setCardNumber('');
    setExpDate('');
    setCvv('');
    setError('');
  };

  const handleSubscribe = () => {
    setSubscribed(true);
  };

  const handleLongPress = (index: number) => {
    Alert.alert(
      "Set as Primary Card",
      "Do you want to set this card as your primary card?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "OK", onPress: () => setPrimaryCard(index) }
      ]
    );
  };

  const setPrimaryCard = (index: number) => {
    const updatedCards = cards.map((card, i) => ({
      ...card,
      isPrimary: i === index
    }));
    setCards(updatedCards);
  };

  const formatCardNumber = (input: string) => {
    let formattedInput = input.replace(/\D/g, '');
    formattedInput = formattedInput.replace(/(.{4})/g, '$1 ');
    formattedInput = formattedInput.trim();
    return formattedInput;
  };

  const formatExpDate = (input: string) => {
    let formattedInput = input.replace(/\D/g, '');
    if (formattedInput.length > 2) {
      const month = parseInt(formattedInput.slice(0, 2), 10);
      const year = formattedInput.slice(2, 4);
      if (month < 1 || month > 12) {
        formattedInput = '';
      } else {
        formattedInput = `${month}/${year}`;
      }
    }
    return formattedInput;
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: isDarkMode ? '#333' : '#f2f2f2' }]}>
      <View style={styles.paymentMethod}>
        <Text style={[styles.sectionTitle, { color: isDarkMode ? '#fff' : '#000' }]}>Payment Method</Text>
        {cards.length > 0 ? (
          cards.map((card, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.cardContainer, { backgroundColor: isDarkMode ? '#444' : '#fff' }]}
              onLongPress={() => handleLongPress(index)}
            >
              <View style={styles.cardDetails}>
                {card.cardNumber.startsWith('4') && (
                  <Icon name="cc-visa" size={24} color={isDarkMode ? '#1a1f71' : '#1a1f71'} />
                )}
                {card.cardNumber.startsWith('5') && (
                  <Icon name="cc-mastercard" size={24} color={isDarkMode ? '#ff5f00' : '#ff5f00'} />
                )}
                {card.cardNumber.startsWith('3') && (
                  <Icon name="cc-amex" size={24} color={isDarkMode ? '#007a33' : '#007a33'} />
                )}
                <Text style={[styles.cardNumber, { color: isDarkMode ? '#fff' : '#000' }]}>
                  {'**** **** **** ' + card.cardNumber.slice(-4)}
                </Text>
              </View>
              {card.isPrimary && (
                <View style={styles.primaryBadge}>
                  <Text style={styles.primaryBadgeText}>Primary</Text>
                </View>
              )}
            </TouchableOpacity>
          ))
        ) : (
          <Text style={[styles.noPaymentText, { color: isDarkMode ? '#888' : '#888' }]}>No payment method on file.</Text>
        )}
        {showCardFields ? (
          <View style={styles.cardFields}>
            <TextInput
              style={[styles.input, { backgroundColor: isDarkMode ? '#555' : '#fff' },{ color: isDarkMode ? '#fff' : '#000' }]}
              placeholder="Card Number"
              placeholderTextColor={isDarkMode ? '#999' : '#999'}
              keyboardType="numeric"
              maxLength={19}
              value={formatCardNumber(cardNumber)}
              onChangeText={(text) =>
                setCardNumber(
                  text.replace(/\s/g, '').replace(/\D/g, '').substring(0, 16)
                )
              }
              editable={!subscribed}
            />
            <View style={styles.cardRow}>
              <TextInput
                style={[styles.inputHalf, styles.inputExpDate, { backgroundColor: isDarkMode ? '#555' : '#fff' },{ color: isDarkMode ? '#fff' : '#000' }]}
                placeholder="MM/YY"
                placeholderTextColor={isDarkMode ? '#999' : '#999'}
                keyboardType="numeric"
                maxLength={5}
                value={formatExpDate(expDate)}
                onChangeText={(text) =>
                  setExpDate(text.replace(/\D/g, '').substring(0, 4))
                }
                editable={!subscribed}
              />
              <TextInput
                style={[styles.inputHalf, styles.inputCVV, { backgroundColor: isDarkMode ? '#555' : '#fff' },{ color: isDarkMode ? '#fff' : '#000' }]}
                placeholder="CVV"
                placeholderTextColor={isDarkMode ? '#999' : '#999'}
                keyboardType="numeric"
                maxLength={4}
                value={cvv}
                onChangeText={(text) =>
                  setCvv(text.replace(/\D/g, '').substring(0, 3))
                }
                editable={!subscribed}
              />
            </View>
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
            <TouchableOpacity style={[styles.saveCardButton, { backgroundColor: isDarkMode ? '#4caf50' : '#4caf50' }]} onPress={handleSaveCard}>
              <Text style={styles.saveCardText}>Save Card</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.addCardButton} onPress={handleAddCard}>
            <Text style={[styles.addCardText, { color: isDarkMode ? '#4caf50' : '#4caf50' }]}>Add Card</Text>
            <Icon name="plus-circle" size={24} color={isDarkMode ? '#4caf50' : '#4caf50'} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.promoCode}>
        <Text style={[styles.sectionTitle, { color: isDarkMode ? '#fff' : '#000' }]}>Promo Code</Text>
        <TextInput
          style={[styles.input, { backgroundColor: isDarkMode ? '#555' : '#fff' },{ color: isDarkMode ? '#fff' : '#000' }]}
          placeholder="Apply Promo Code"
          editable={!subscribed}
        />
      </View>

      {/* <View style={styles.credits}>
        <Text style={[styles.sectionTitle, { color: isDarkMode ? '#fff' : '#000' }]}>Wag! Credits</Text>
        <Text style={[styles.creditsText, { color: isDarkMode ? '#aaa' : '#000' }]}>Available Credits:</Text>
      </View> */}

      {/* <View style={styles.promos}>
        <Text style={[styles.sectionTitle, { color: isDarkMode ? '#fff' : '#000' }]}>Wag! Promos</Text>
        <Text style={[styles.noPromosText, { color: isDarkMode ? '#aaa' : '#888' }]}>You have no available promotions.</Text>
      </View> */}

      <View style={styles.subscription}>
        <Text style={[styles.sectionTitle, { color: isDarkMode ? '#fff' : '#000' }]}>Subscriptions</Text>
        <TouchableOpacity style={[styles.subscriptionContainer, { backgroundColor: isDarkMode ? '#444' : '#fff' }]} onPress={handlepremium}>
          <Text style={[styles.subscriptionTitle, { color: isDarkMode ? '#fff' : '#000' }]}>Atlantapet! Premium</Text>
          <Text style={[styles.joinNowText, { color: isDarkMode ? '#12ccb7' : '#888' }]}>Join now!</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.subscribeButton, { backgroundColor: isDarkMode ? '#4caf50' : '#4caf50' }]} onPress={handleSubscribe}>
          <Text style={styles.subscribeText}>Add Now</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: wp('4%'),
  },
  sectionTitle: {
    fontSize: wp('4%'),
    fontWeight: 'bold',
    marginBottom: hp('1%'),
  },
  paymentMethod: {
    marginBottom: hp('2%'),
  },
  cardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: wp('4%'),
    borderRadius: wp('2%'),
    marginBottom: hp('1%'),
    position: 'relative',
  },
  cardDetails: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardNumber: {
    marginLeft: wp('2%'),
    fontSize: wp('4%'),
  },
  primaryBadge: {
    position: 'absolute',
    right: wp('4%'),
    top: hp('2%'),
    backgroundColor: '#4caf50',
    paddingVertical: hp('0.5%'),
    paddingHorizontal: wp('2%'),
    borderRadius: wp('2%'),
  },
  primaryBadgeText: {
    color: '#fff',
    fontSize: wp('3%'),
    fontWeight: 'bold',
  },
  addCardButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp('1%'),
  },
  addCardText: {
    fontSize: wp('4%'),
    marginRight: wp('2%'),
  },
  noPaymentText: {
    color: '#888',
    marginBottom: hp('1%'),
  },
  cardFields: {
    marginTop: hp('1%'),
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  input: {
    backgroundColor: '#fff',
    padding: wp('4%'),
    borderRadius: wp('2%'),
    marginBottom: hp('1%'),

  },
  inputHalf: {
    backgroundColor: '#fff',
    padding: wp('4%'),
    borderRadius: wp('2%'),
    marginBottom: hp('1%'),
    flex: 0.48,
  },
  inputExpDate: {},
  inputCVV: {},
  saveCardButton: {
    backgroundColor: '#4caf50',
    padding: wp('4%'),
    borderRadius: wp('2%'),
    alignItems: 'center',
    marginTop: hp('1%'),
  },
  saveCardText: {
    color: '#fff',
    fontSize: wp('4%'),
  },
  errorText: {
    color: 'red',
    fontSize: wp('3.5%'),
    marginBottom: hp('1%'),
  },
  promoCode: {
    marginBottom: hp('2%'),
  },
  credits: {
    marginBottom: hp('2%'),
  },
  creditsText: {
    fontSize: wp('4%'),
  },
  promos: {
    marginBottom: hp('2%'),
  },
  noPromosText: {
    fontSize: wp('4%'),
    color: '#888',
  },
  subscription: {
    marginBottom: hp('2%'),
  },
  subscriptionContainer: {
    backgroundColor: '#fff',
    padding: wp('4%'),
    borderRadius: wp('2%'),
    marginBottom: hp('1%'),
  },
  subscriptionTitle: {
    fontSize: wp('4%'),
    fontWeight: 'bold',
  },
  joinNowText: {
    fontSize: wp('4%'),
    color: '#888',
  },
  subscribeButton: {
    backgroundColor: '#4caf50',
    padding: wp('4%'),
    borderRadius: wp('2%'),
    marginTop:wp('14%'),
    marginHorizontal:wp('14%'),
    alignItems: 'center',
  },
  subscribeText: {
    color: '#fff',
    fontSize: wp('4%'),
  },
});

export default PaymentScreen;
