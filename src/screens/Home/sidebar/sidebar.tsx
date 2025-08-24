import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, useColorScheme, Alert } from 'react-native';
import { Card, Provider as PaperProvider } from 'react-native-paper';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';

const Dashboard: React.FC = () => {
  const navigation = useNavigation();
  const colorScheme = useColorScheme();
  const isDarkTheme = colorScheme === 'dark';

  const handlechatbot = () => {
    navigation.navigate('chatbot' as never);
  };

  const handlesupport = () => {
    navigation.navigate('support' as never);
  };

  const handleschedule = () => {
    navigation.navigate('schedule' as never);
  };

  const handleprofile = () => {
    navigation.navigate('profile' as never);
  };

  const handlewalk = () => {
    navigation.navigate('Walk' as never);
  };
  const handlewallet = () => {
    navigation.navigate('Wallet' as never);
  };
  const handlepremium = () => {
    navigation.navigate('premium' as never);
  };

  const handleLogout = () => {
    Alert.alert(
      "Confirm Logout",
      "Are you sure you want to log out?",
      [
        {
          text: "No",
          onPress: () => console.log("Logout Cancelled"),
          style: "cancel"
        },
        {
          text: "Yes",
          onPress: () => {
            navigation.navigate('Signin' as never); // Replace 'login' with your actual login screen name
          }
        }
      ]
    );
  };

  return (
    <PaperProvider>
      <ScrollView contentContainerStyle={[styles.container, { backgroundColor: isDarkTheme ? '#121212' : '#ffffff' }]}>
        <View style={styles.header}>
          <Text style={[styles.name, { color: isDarkTheme ? '#ffffff' : '#000000' }]}>Hammad Aslam</Text>
          <TouchableOpacity style={styles.menuItem} onPress={handleprofile}>
            <Text style={[styles.link, { color: 'green' }]}>View my profile/pets</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.menu}>
          <Card style={styles.menuCard}>
            <TouchableOpacity style={styles.menuItem} onPress={handleschedule}>
              <Icon name="calendar" size={wp('7%')} color={isDarkTheme ? '#fff' : '#000'} />
              <Text style={[styles.menuText, { color: isDarkTheme ? '#ffffff' : '#000000' }]}>Schedule</Text>
            </TouchableOpacity>
          </Card>
          <Card style={styles.menuCard}>
            <TouchableOpacity style={styles.menuItem} onPress={handlechatbot}>
              <Icon name="chat-processing-outline" size={wp('7%')} color={isDarkTheme ? '#fff' : '#000'} />
              <Text style={[styles.menuText, { color: isDarkTheme ? '#ffffff' : '#000000' }]}>Messages</Text>
            </TouchableOpacity>
          </Card>
          <Card style={styles.menuCard}>
            <TouchableOpacity style={styles.menuItem} onPress={handlewallet}>
              <Icon name="wallet-outline" size={wp('7%')} color={isDarkTheme ? '#fff' : '#000'} />
              <Text style={[styles.menuText, { color: isDarkTheme ? '#ffffff' : '#000000' }]}>Wallet</Text>
            </TouchableOpacity>
          </Card>
        </View>

        <Card style={[styles.card, { backgroundColor: isDarkTheme ? '#2b2b2b' : '#ffffff' }]}>
          <TouchableOpacity style={styles.cardContent}>
            <View>
              <Text style={[styles.cardText, { color: isDarkTheme ? '#ffffff' : '#000000' }]}>Caregivers</Text>
              <Text style={[styles.cardLink, { color: '#00aaff' }]}>Book now</Text>
            </View>
            <Icon name="chevron-right" size={wp('6%')} color="#3a3a3a" />
          </TouchableOpacity>
        </Card>
        <Card style={[styles.card, { backgroundColor: isDarkTheme ? '#2b2b2b' : '#ffffff' }]}>
          <TouchableOpacity style={styles.cardContent}>
            <View>
              <Text style={[styles.cardText, { color: isDarkTheme ? '#ffffff' : '#000000' }]}>Past Services</Text>
              <Text style={[styles.cardLink, { color: '#00aaff' }]}>0 services complete</Text>
            </View>
            <Icon name="chevron-right" size={wp('6%')} color="#3a3a3a" />
          </TouchableOpacity>
        </Card>
        <TouchableOpacity onPress={handlepremium} style={[styles.card, { backgroundColor: '#fcebb6' }]}>
          <View style={styles.cardContent}>
            <Text style={[styles.cardText, { color: isDarkTheme ? '#555' : '#000000' }]}>Atlantapet! Premium - Save 5%+</Text>
            <Icon name="chevron-right" size={wp('6%')} color="#3a3a3a" />
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => {}} style={[styles.card, { backgroundColor: '#c6f6d5' }]}>
          <View style={styles.cardContent}>
            <Text style={[styles.cardText, { color: isDarkTheme ? '#555' : '#000000' }]}>Get $$$</Text>
            <Icon name="chevron-right" size={wp('6%')} color="#3a3a3a" />
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={handlewalk} style={[styles.card, { backgroundColor: '#d0d7f3' }]}>
          <View style={styles.cardContent}>
            <Text style={[styles.cardText, { color: isDarkTheme ? '#555' : '#000000' }]}>Atlanta! Wellness</Text>
            <Icon name="chevron-right" size={wp('6%')} color="#3a3a3a" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.lockbox} onPress={handlesupport}>
          <Icon name="help-circle" size={wp('6%')} color="#b5b5b5" />
          <Text style={[styles.lockboxText, { color: '#b5b5b5' }]}>Help</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.lockbox}>
          <Icon name="thumb-up" size={wp('6%')} color="#b5b5b5" />
          <Text style={[styles.lockboxText, { color: '#b5b5b5' }]}>Feedback</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.lockbox} onPress={handleLogout}>
          <Icon name="cog" size={wp('6%')} color="#b5b5b5" />
          <Text style={[styles.lockboxText, { color: '#b5b5b5' }]}>Log out</Text>
        </TouchableOpacity>
      </ScrollView>
    </PaperProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: wp('5%'),
  },
  header: {
    alignItems: 'center',
    marginVertical: hp('2%'),
  },
  name: {
    fontSize: wp('6%'),
    fontWeight: 'bold',
  },
  link: {
    fontSize: wp('3%'),
    fontWeight: 'bold',
    marginTop: wp('2%'),
  },
  menu: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: hp('2%'),
  },
  menuCard: {
    width: wp('25%'),
    borderRadius: wp('4%'),
    elevation: 2,
    padding: wp('4%'),
    marginTop: hp('1%'),
  },
  menuItem: {
    alignItems: 'center',
  },
  menuText: {
    marginTop: hp('1%'),
  },
  card: {
    padding: wp('4%'),
    borderRadius: wp('4%'),
    marginVertical: hp('1%'),
    elevation: 2,
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardText: {
    fontSize: wp('4%'),
  },
  cardLink: {
    fontSize: wp('3.5%'),
  },
  lockbox: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: wp('4%'),
  },
  lockboxText: {
    marginLeft: wp('4%'),
  },
});

export default Dashboard;
