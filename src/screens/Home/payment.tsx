import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, StyleSheet, ScrollView, useColorScheme, Dimensions, Image, Modal } from 'react-native';
import { RadioButton } from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const PaymentScreen = () => {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [cvv, setCvv] = useState<string>('');
  const [cardNumber, setCardNumber] = useState<string>('');
  const [expDate, setExpDate] = useState<string>('');

  const colorScheme = useColorScheme();
  const windowWidth = Dimensions.get('window').width;
  const [modalVisible, setModalVisible] = useState(false);
  const navigation = useNavigation();

  const handleSend = () => {
    setModalVisible(true);

    setTimeout(() => {
      setModalVisible(false);
      navigation.navigate('Home' as never);
    }, 5000);
  };

  const isDarkMode = colorScheme === 'dark';
  const styles = createStyles(isDarkMode, windowWidth);

  // Function to format card number with spaces after every 4 digits
  const formatCardNumber = (input: string) => {
    // Remove all non-numeric characters
    let formattedInput = input.replace(/\D/g, '');
    // Insert space after every 4 characters
    formattedInput = formattedInput.replace(/(.{4})/g, '$1 ');
    // Remove trailing space
    formattedInput = formattedInput.trim();
    return formattedInput;
  };

  // Function to format MM/YY as MM/YY and restrict MM to 01-12
  const formatExpDate = (input: string) => {
    // Remove all non-numeric characters
    let formattedInput = input.replace(/\D/g, '');
    // Format as MM/YY and ensure MM is within 01 to 12
    if (formattedInput.length > 2) {
      const month = parseInt(formattedInput.slice(0, 2), 10);
      const year = formattedInput.slice(2, 4);
      
      // Restrict month to be between 01 and 12
      if (month < 1 || month > 12) {
        formattedInput = '';
      } else {
        formattedInput = `${month}/${year}`;
      }
    }
    
    return formattedInput;
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Select the payment method you want to use</Text>

      <TouchableOpacity style={styles.paymentOption} onPress={() => setSelectedMethod('PayPal')}>
        <Icon name="logo-paypal" size={windowWidth * 0.1} color="#0070BA" />
        <Text style={styles.paymentText}>PayPal</Text>
        <RadioButton
          value="PayPal"
          status={selectedMethod === 'PayPal' ? 'checked' : 'unchecked'}
          onPress={() => setSelectedMethod('PayPal')}
        />
      </TouchableOpacity>

      <TouchableOpacity style={styles.paymentOption} onPress={() => setSelectedMethod('GooglePay')}>
        <Image source={require('/Users/mac/Atlantapet/src/assets/images/google.png')} style={styles.modalIcon} />
        <Text style={styles.paymentText}>Google Pay</Text>
        <RadioButton
          value="GooglePay"
          status={selectedMethod === 'GooglePay' ? 'checked' : 'unchecked'}
          onPress={() => setSelectedMethod('GooglePay')}
        />
      </TouchableOpacity>

      <TouchableOpacity style={styles.paymentOption} onPress={() => setSelectedMethod('ApplePay')}>
        <Icon name="logo-apple" size={windowWidth * 0.1} color="#000" />
        <Text style={styles.paymentText}>Apple Pay</Text>
        <RadioButton
          value="ApplePay"
          status={selectedMethod === 'ApplePay' ? 'checked' : 'unchecked'}
          onPress={() => setSelectedMethod('ApplePay')}
        />
      </TouchableOpacity>

      <TouchableOpacity style={styles.paymentOption} onPress={() => setSelectedMethod('Card')}>
        <Icon name="card" size={windowWidth * 0.1} color="#000" />
        <Text style={styles.paymentText}>Card</Text>
        <RadioButton
          value="Card"
          status={selectedMethod === 'Card' ? 'checked' : 'unchecked'}
          onPress={() => setSelectedMethod('Card')}
        />
      </TouchableOpacity>

      {selectedMethod === 'Card' && (
        <View style={styles.cardDetails}>
          <TextInput
            style={styles.input}
            placeholder="Card Number"
            placeholderTextColor="#999"
            keyboardType="numeric"
            maxLength={19} // Adjusted for spaces
            value={formatCardNumber(cardNumber)} // Format card number
            onChangeText={(text) => setCardNumber(text.replace(/\s/g, '').replace(/\D/g, '').substring(0, 16))}
          />
          <View style={styles.cardRow}>
            <TextInput
              style={[styles.inputHalf, styles.inputExpDate]}
              placeholder="MM/YY"
              placeholderTextColor="#999"
              keyboardType="numeric"
              maxLength={5}
              value={formatExpDate(expDate)} // Format MM/YY
              onChangeText={(text) => setExpDate(text.replace(/\D/g, '').substring(0, 4))}
            />
            <TextInput
              style={[styles.inputHalf, styles.inputCVV]}
              placeholder="CVV"
              placeholderTextColor="#999"
              keyboardType="numeric"
              maxLength={3}
              value={cvv}
              onChangeText={(text) => setCvv(text.replace(/\D/g, '').substring(0, 3))}
            />
          </View>
        </View>
      )}

      <Text style={styles.subHeader}>Promo code</Text>
      <TextInput style={styles.input} placeholder="Promo code" placeholderTextColor="#999" />

      <View style={styles.totalCostContainer}>
        <View style={styles.costRow}>
          <Text style={styles.costLabel}>Booking fee</Text>
          <Text style={styles.costValue}>$2</Text>
        </View>
        <View style={styles.costRow}>
          <Text style={styles.costLabel}>Service</Text>
          <Text style={styles.costValue}>$20</Text>
        </View>
        <View style={styles.costRow}>
          <Text style={styles.costLabel}>Promo code</Text>
          <Text style={[styles.costValue, { color: 'green' }]}>- $1</Text>
        </View>
        <View style={styles.costRow}>
          <Text style={styles.costLabelTotal}>Total</Text>
          <Text style={styles.costValueTotal}>$21</Text>
        </View>
      </View>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(false);
        }}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalText}>Booking successful</Text>
            <Text style={styles.modalSubText}>
              Payment successful, and booking confirmed. Redirecting to homepage.
            </Text>
          </View>
        </View>
      </Modal>

      <TouchableOpacity style={styles.payButton} onPress={handleSend}>
        <Text style={styles.payButtonText}>Order Now</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const createStyles = (isDarkMode: boolean, windowWidth: number) =>
  StyleSheet.create({
    container: {
      flexGrow: 1,
      padding: windowWidth * 0.04,
      backgroundColor: isDarkMode ? '#010A0C' : '#FFF',
    },
    header: {
      fontSize: windowWidth * 0.04,
      color: isDarkMode ? '#FFF' : '#000',
      marginBottom: windowWidth * 0.04,
    },
    paymentOption: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDarkMode ? '#fff' : '#FFF',
      padding: windowWidth * 0.02,
      borderRadius: windowWidth * 0.02,
      marginBottom: windowWidth * 0.034,
      borderWidth: 1,
    },
    paymentText: {
      flex: 1,
      color: isDarkMode ? '#010A0C' : '#010A0C',
      marginLeft: windowWidth * 0.024,
      fontSize: windowWidth * 0.044,
      fontWeight:'400'
    },
    subHeader: {
      fontSize: windowWidth * 0.04,
      color: isDarkMode ? '#FFF' : '#000',
      marginBottom: windowWidth * 0.025,
    },
    input: {
      backgroundColor: isDarkMode ? '#333' : '#FFF',
      borderRadius: windowWidth * 0.03,
      padding: windowWidth * 0.025,
      color: isDarkMode ? '#FFF' : '#010A0C',
      marginBottom: windowWidth * 0.05,
      borderWidth: 1,
      fontSize: windowWidth * 0.045,
    },
    totalCostContainer: {
      backgroundColor: isDarkMode ? '#010A0C' : '#FFF',
      borderRadius: windowWidth * 0.03,
      padding: windowWidth * 0.05,
      marginBottom: windowWidth * 0.05,
      borderWidth: 1,
    },
    costRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: windowWidth * 0.03,
    },
    costLabel: {
      color: isDarkMode ? '#FFF' : '#000',
      fontSize: windowWidth * 0.044,
    },
    costValue: {
      color: isDarkMode ? '#FFF' : '#000',
      fontSize: windowWidth * 0.044,
    },
    costLabelTotal: {
      color: isDarkMode ? '#FFF' : '#000',
      fontSize: windowWidth * 0.044,
      fontWeight: 'bold',
    },
    costValueTotal: {
      color: isDarkMode ? '#FFF' : '#000',
      fontSize: windowWidth * 0.04,
      fontWeight: 'bold',
    },
    payButton: {
      backgroundColor: '#12CCB7',
      padding: windowWidth * 0.04,
      marginHorizontal: windowWidth * 0.25,
      marginTop: windowWidth * 0.08,
      borderRadius: windowWidth * 0.09,
      alignItems: 'center',
    },
    payButtonText: {
      color: '#000',
      fontSize: windowWidth * 0.04,
      fontWeight: 'bold',
    },
    modalContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
      backgroundColor: '#fff',
      width: '80%',
      paddingHorizontal: '5%',
      paddingVertical: '3%',
      alignItems: 'center',
      borderRadius: windowWidth * 0.02,
    },
    modalText: {
      fontSize: windowWidth * 0.05,
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: '2%',
      color: '#000',
    },
    modalSubText: {
      fontSize: windowWidth * 0.04,
      textAlign: 'center',
      marginBottom: '1%',
      color: '#000',
    },
    cardDetails: {
      marginTop: windowWidth * 0.04,
    },
    cardRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: windowWidth * 0.025,
    },
    inputHalf: {
      flex: 1,
      marginRight: windowWidth * 0.025,
      backgroundColor: isDarkMode ? '#333' : '#FFF',
      borderRadius: windowWidth * 0.03,
      padding: windowWidth * 0.025,
      color: isDarkMode ? '#FFF' : '#010A0C',
      marginBottom: windowWidth * 0.05,
      borderWidth: 1,
      fontSize: windowWidth * 0.045,
    },
    inputExpDate: {
      width: '40%', // Adjust width as needed
    },
    inputCVV: {
      width: '30%', // Adjust width as needed
    },
    modalIcon: {
      width: 45,
      height: 45,
      marginBottom: windowWidth * 0.02, // Adjust margin as needed
    },
  });

export default PaymentScreen;
