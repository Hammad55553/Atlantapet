import React, { useState, useEffect } from 'react';
import {
    View,TextInput,TouchableOpacity,Text, StyleSheet,Image,Platform, Modal,TouchableWithoutFeedback,ScrollView,useColorScheme,
} from 'react-native';
// import CheckBox from '@react-native-community/checkbox';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import SplashScreen from 'react-native-splash-screen';
// import { GoogleSignin, GoogleSigninButton } from '@react-native-google-signin/google-signin';
import { useNavigation } from '@react-navigation/native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const Login = () => {
    const navigation = useNavigation();
    const colorScheme = useColorScheme();
    const isDarkMode = colorScheme === 'dark';
    const [error, setError] = useState<string>('');

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [loginAttempts, setLoginAttempts] = useState(0);
    const [accountLocked, setAccountLocked] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [showInvalidCredentialsModal, setShowInvalidCredentialsModal] = useState(false);

    // useEffect(() => {
    //     GoogleSignin.configure({
    //         // Your Google Sign-In configuration options here
    //     });
    // }, []);

     useEffect(() => {
    if (Platform.OS === 'android') {
      const timeout = setTimeout(() => {
        SplashScreen.hide();
      }, 2000);

      return () => clearTimeout(timeout);
    }
  }, []);

  const handleLogin = () => {
    setError('');
    setEmailError('');
    setPasswordError('');

    if (accountLocked) {
        return;
    }

    if (email.trim() === '') {
        setEmailError('Email is required');
        return;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
        setEmailError('Invalid email format');
        return;
    }

    if (!password) {
        setPasswordError('Password is required');
        return;
    }

    setLoginAttempts(0);
    navigation.navigate('OTPVerification' as never);
};

    const handleLsignup = () => {
        navigation.navigate('Create'as never); 
    };
    const handleLforget = () => {
        navigation.navigate('forget'as never); 
    };
    const closeModal = () => {
        setShowPopup(false);
        setShowInvalidCredentialsModal(false);
    };

    const InvalidCredentialsModal = () => (
        <Modal
            animationType="fade"
            transparent={true}
            visible={showInvalidCredentialsModal}
            onRequestClose={closeModal}
        >
            <TouchableWithoutFeedback onPress={closeModal}>
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Icon name="close-circle-outline" size={wp('10%')} color="red" style={styles.modalIcon} />
                        <Text style={styles.modalText1}>Invalid credentials</Text>
                        <Text style={styles.modalText2}>You have entered the{'\n'}incorrect credentials</Text>
                    </View>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );

    const LockoutModal = () => (
        <Modal
            animationType="fade"
            transparent={true}
            visible={showPopup}
            onRequestClose={closeModal}
        >
            <TouchableWithoutFeedback onPress={closeModal}>
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Icon name="close-circle-outline" size={wp('10%')} color="red" style={styles.modalIcon} />
                        <Text style={styles.modalText1}>Account lockout</Text>
                        <Text style={styles.modalText2}>Your account is locked due to{"\n"}too many failed login attempts</Text>
                    </View>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );

    return (
        <ScrollView
            contentContainerStyle={[
                styles.container,
                isDarkMode ? styles.containerDark : styles.containerLight,
                { padding: wp('5%') } // Responsive padding
            ]}
        >
            <InvalidCredentialsModal />
            <LockoutModal />

            <Text style={[styles.label, isDarkMode ? styles.textDark : styles.textLight]}>Email Address</Text>
            <TextInput
                style={[
                    styles.input,
                    isDarkMode ? styles.inputDark : styles.inputLight,
                    { height: hp('7%') } // Responsive height
                ]}
                placeholder="Email address"
                placeholderTextColor="#888"
                onChangeText={(text) => {
                    setEmail(text);
                    setEmailError('');
                }}
                value={email}
            />
            {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}

            <Text style={[styles.label, isDarkMode ? styles.textDark : styles.textLight]}>Password</Text>
            <View>
                <TextInput
                    style={[
                        styles.input,
                        isDarkMode ? styles.inputDark : styles.inputLight,
                        { height: hp('7%') } // Responsive height
                    ]}
                    placeholder="Password"
                    placeholderTextColor="#888"
                    secureTextEntry={!showPassword}
                    onChangeText={(text) => {
                        setPassword(text);
                        setPasswordError('');
                    }}
                    value={password}
                />
                <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                    style={styles.eyeIcon}
                >
                    <Icon name={showPassword ? 'eye' : 'eye-off'} size={wp('6%')} color="#12CCB7" />
                </TouchableOpacity>
            </View>
            {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}

            {/* <View style={styles.checkboxContainer}>
                <CheckBox
                    value={rememberMe}
                    onValueChange={setRememberMe}
                    tintColors={{ true: '#12CCB7', false: '#12CCB7' }}
                />
                <Text style={[styles.checkboxLabel, isDarkMode ? styles.textDark : styles.textLight]}>Remember me</Text>
            </View> */}

            <TouchableOpacity
                style={styles.nextButton}
                onPress={handleLogin}
            >
                <Text style={styles.nextButtonText}>NEXT</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleLforget}>
                <Text style={styles.forgotPassword}>FORGOT PASSWORD?</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleLsignup}>
                <Text style={styles.forgotPassword}>SignUp</Text>
            </TouchableOpacity>

            <View style={styles.divider}>
                <View style={[styles.line1, isDarkMode ? styles.lightLine : styles.darkLine]} />
                <Text style={[styles.dividerText, isDarkMode ? styles.textDark : styles.textLight]}>or login with</Text>
                <View style={[styles.line2, isDarkMode ? styles.lightLine : styles.darkLine]} />
            </View>

            <View style={styles.socialButtons}>
                {/* <GoogleSigninButton
                    style={styles.googleButton}
                    size={GoogleSigninButton.Size.Icon}
                    color={GoogleSigninButton.Color.Dark}
                    onPress={() => console.log('Google Signin')}
                /> */}
                <TouchableOpacity style={styles.facebookButton} onPress={() => console.log('Facebook login')}>
                    <Icon name="facebook" size={wp('8%')} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.socialButtons} onPress={() => console.log('Facebook login')}>
                <Image source={require('/Users/mac/Atlantapet/src/assets/images/google.png')} style={styles.modalIcon} />
                </TouchableOpacity>

                <TouchableOpacity
                    style={[
                        styles.appleButton,
                        isDarkMode ? styles.appleButtonDark : styles.appleButtonLight,
                    ]}
                >
                    <Icon name="apple" size={wp('10%')} color="#fff" />
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
    },
    containerDark: {
        backgroundColor: '#010A0C',
    },
    containerLight: {
        // backgroundColor: '#F8F7F4',
    },
    input: {
        borderWidth: 1,
        borderRadius: 5,
        marginBottom: hp('2%'),
        paddingHorizontal: wp('4%'), 
    },
    inputDark: {
        backgroundColor: '#51514C',
        color: '#fff',
    },
    inputLight: {
        // backgroundColor: '#fff',
        color: '#000',
    },
    eyeIcon: {
        position: 'absolute',
        right: wp('4%'), 
        marginTop: hp('2%'), 
    },
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: hp('2%'), 
    },
    checkboxLabel: {
        fontSize: wp('4%'),
    },
    nextButton: {
        backgroundColor: '#888',
        borderRadius: wp('10%'), 
        marginVertical: hp('2%'),
        marginHorizontal: wp('24%'), 
        paddingVertical: hp('2%'), 
        alignItems: 'center',
    },
    nextButtonText: {
        fontSize: wp('4.5%'),
        fontWeight: 'bold',
    },
    forgotPassword: {
        color: '#12CCB7',
        textAlign: 'center',
        fontSize: wp('3.5%'), 
        marginTop: hp('2%'),
        fontWeight: '700',
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: hp('2%'),
        marginTop: hp('6%'), 
    },
    line1: {
        flex: 1,
        height: 1,
        marginLeft: wp('3%'), 
    },
    line2: {
        flex: 1,
        height: 1,
        marginRight: wp('3%'), 
    },
    lightLine: {
        backgroundColor: '#F8F7F4',
    },
    darkLine: {
        backgroundColor: '#010A0C',
    },
    dividerText: {
        marginHorizontal: wp('3%'), 
        fontSize: wp('3.5%'), 
        fontWeight: '600',
    },
    socialButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: hp('2%'), 
        
    },
    googleButton: {
        width: wp('18%'), 
        height: hp('6%'), 
    },
    facebookButton: {
        backgroundColor: '#4267B2',
        width: wp('18%'), 
        height: hp('6%'), 
        borderRadius: wp('3%'),
        alignItems: 'center',
        justifyContent: 'center',
    },
    appleButton: {
        backgroundColor: '#000',
        width: wp('18%'), 
        height: hp('6%'), 
        borderRadius: wp('3%'), 
        alignItems: 'center',
        justifyContent: 'center',
    },
    appleButtonDark: {
        backgroundColor: '#010A0C',
    },
    appleButtonLight: {
        // backgroundColor: '#F8F7F4',
    },
    label: {
        fontSize: wp('4%'), 
        fontWeight: '600',
        marginBottom: hp('1%'), 
    },
    textDark: {
        color: '#fff',
    },
    textLight: {
        // color: '#000',
    },
    errorText: {
        color: 'red',
        marginBottom: hp('1%'), 
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        backgroundColor: '#fff',
        padding: wp('8%'),
        borderRadius: wp('3%'),
        alignItems: 'center',
    },
    modalIcon: {
        marginBottom: hp('2%'), 
        width: wp('12%'), 
        height: hp('6%'),
    },
    modalText1: {
        fontSize: wp('5%'), 
        fontWeight: 'bold',
    },
    modalText2: {
        fontSize: wp('4%'), 
        textAlign: 'center',
    },
});

export default Login;
