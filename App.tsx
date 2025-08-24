import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TouchableOpacity, useColorScheme, Text, View, StyleSheet, StatusBar } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import Home from './src/screens/Home/Home';
import Walk from './src/screens/Home/walk/Walk';
import Start from './src/screens/transport/start';
import masg from './src/screens/Home/chat/masglist';
import Chat from './src/screens/Home/chat/chat';
import Startchat from './src/screens/Home/chat/startchat';
import selectpet from './src/screens/Home/walk/selectpet';
import Payment from './src/screens/Home/payment';
import sidebar from './src/screens/Home/sidebar/sidebar';
import Signin from './src/screens/Login/Login';
import OTPVerification from './src/screens/Login/OTPVerification';
import CreateVerification from './src/screens/createcustomer/OTPcustomer';
import Create from './src/screens/createcustomer/createaccountcustomer';
import forget from './src/screens/Login/forget';
import chatbot from './src/screens/Home/chat/chatbot/chatbot';
import support from './src/screens/Home/chat/chatbot/support';
import schedule from './src/screens/Home/sidebar/schedule';
import profile from './src/screens/Home/sidebar/profile';
import contact from './src/screens/Home/sidebar/contact';
import Wallet from './src/screens/Home/sidebar/wallet';
import premium from './src/screens/Home/sidebar/premium';
import dropin from './src/screens/Home/walk/dropin';

export type RootStackParamList = {
  Home: undefined;
  Walk: undefined;
  Start: undefined;
  masg: undefined;
  Chat: undefined;
  Startchat: undefined;
  selectpet: undefined;
  Payment: undefined;
  sidebar: undefined;
  Signin: undefined;
  OTPVerification: undefined,
  Create: undefined,
  CreateVerification: undefined,
  forget: undefined,
  chatbot: undefined,
  support: undefined,
  schedule: undefined,
  profile: undefined,
  contact: undefined,
  Wallet: undefined;
  premium: undefined;
  dropin: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const CustomHeaderRight = () => {
  return (
    <TouchableOpacity onPress={() => { }} style={styles.buttonContainer}>
      <View style={styles.iconContainer}>
        <Icon name="gift" size={16} color="#00cc99" />
      </View>
      <Text style={styles.buttonText}>
        Earn$$$
      </Text>
    </TouchableOpacity>
  );
};

const App = () => {
  const colorScheme = useColorScheme();
  const isDarkTheme = colorScheme === 'dark';

  return (
    <NavigationContainer theme={isDarkTheme ? DarkTheme : DefaultTheme}>
      <StatusBar barStyle={isDarkTheme ? 'light-content' : 'dark-content'} backgroundColor={isDarkTheme ? '#333' : '#fff'} />
      <Stack.Navigator initialRouteName="Signin" screenOptions={{
        headerStyle: {
          backgroundColor: isDarkTheme ? '#000' : '#fff', // Dark mode: #000, Light mode: #fff
        },
        headerTintColor: '#00cc99', // Header text color
        headerTitleAlign: 'left', // Align header title to left
      }}>
        <Stack.Screen
          name="Home" component={Home} options={({ navigation }) => ({
            headerShown: true, title: 'Atlanta Pet Transport',
            headerLeft: () => (

              <TouchableOpacity onPress={() => navigation.navigate('sidebar')}>
                <Icon name="menu" size={24} color="#00cc99" style={{ marginHorizontal: 15 }} />
              </TouchableOpacity>
            ),
            headerRight: () => <CustomHeaderRight />,
          })}
        />
        <Stack.Screen name="Walk" component={Walk} options={{ headerShown: true, title: '', headerStyle: { backgroundColor: 'transparent' }, headerTransparent: true, }} />
        <Stack.Screen
          name="Start" component={Start} options={({ navigation }) => ({
            headerShown: true, title: '', headerStyle: { backgroundColor: 'transparent', }, headerTransparent: true, headerLeft: () => (
              <TouchableOpacity onPress={() => navigation.navigate('Home')}>
                <View style={{ backgroundColor: 'white', borderRadius: 100, padding: 5 }}>
                  <Icon name="menu" size={24} color="#00cc99" style={{ paddingHorizontal: 5 }} />
                </View>
              </TouchableOpacity>
            ),
          })}
        />
        <Stack.Screen name="masg" component={masg} options={{ headerShown: true, title: 'Massege', }} />
        <Stack.Screen name="Chat" component={Chat} options={{ headerShown: true, title: 'Maryland Winkles' }} />
        <Stack.Screen name="Startchat" component={Startchat} options={{ headerShown: true, title: '', headerStyle: { backgroundColor: 'transparent', }, headerTintColor: '#fff', headerTransparent: true, }} />
        <Stack.Screen name="selectpet" component={selectpet} options={{ headerShown: true, title: 'Details', }} />
        <Stack.Screen name="Payment" component={Payment} options={{ headerShown: true, title: 'Payment', }} />
        <Stack.Screen
          name="sidebar" component={sidebar} options={({ navigation }) => ({
            headerShown: true, title: '', headerLeft: () => (
              <TouchableOpacity onPress={() => navigation.navigate('Home')}>
                <Icon name="close" size={26} color="#00cc99" style={{ marginHorizontal: 15 }} />
              </TouchableOpacity>
            ),
          })}
        />
        <Stack.Screen name="Create" component={Create} options={{ headerShown: true, title: 'Create Account', }} />
        <Stack.Screen name="Signin" component={Signin} options={{ headerShown: true, title: 'Login Your Account', }} />
        <Stack.Screen name="OTPVerification" component={OTPVerification} options={{ headerShown: true, title: 'Login OTP Verification', }} />
        <Stack.Screen name="CreateVerification" component={CreateVerification} options={{ headerShown: true, title: 'Create Account OTP Verification', }} />
        <Stack.Screen name="forget" component={forget} options={{ headerShown: true, title: 'Forget Your Account', }} />
        <Stack.Screen name="chatbot" component={chatbot} options={{ headerShown: true, title: 'Chat With Atlanta Pet Transport App', }} />
        <Stack.Screen name="support" component={support} options={{ headerShown: true, title: 'Atlanta! Customer Support', }} />
        <Stack.Screen name="schedule" component={schedule} options={{ headerShown: true, title: 'My Schedule', }} />
        <Stack.Screen name="profile" component={profile} options={{ headerShown: true, title: 'Profile', }} />
        <Stack.Screen name="contact" component={contact} options={{ headerShown: true, title: 'Contacts', }} />
        <Stack.Screen name="Wallet" component={Wallet} options={{ headerShown: true, title: 'Payments', }} />
        <Stack.Screen name="premium" component={premium} options={{ headerShown: true, title: '', }} />
        <Stack.Screen name="dropin" component={dropin} options={{ headerShown: true, title: '', headerStyle: { backgroundColor: 'transparent' }, headerTransparent: true, }} />
  
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    backgroundColor: '#00cc99',
    borderColor: '#00cc99',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
  iconContainer: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 3,
    marginRight: 5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    backgroundColor: 'transparent',
    borderRadius: 5,
    padding: 3,
  },
});

export default App;
