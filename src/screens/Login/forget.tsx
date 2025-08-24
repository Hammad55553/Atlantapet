import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Text, TouchableOpacity, useColorScheme, Modal, ActivityIndicator } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const ForgotPasswordScreen: React.FC = () => {
    const colorScheme = useColorScheme(); // Get the current color scheme (dark or light)
    const isDark = colorScheme === 'dark';
    const styles = getStyles(isDark);

    const [email, setEmail] = useState<string>('');
    const [error, setError] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [showPopup, setShowPopup] = useState<boolean>(false);
    const [popupMessage, setPopupMessage] = useState<string>('');

    const handleResetPassword = async () => {
        if (email.trim() === '') {
            setError('Email is required');
            return;
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            setError('Invalid email format');
            return;
        }

        // Simulate password reset logic (e.g., API call)
        setError('');
        setLoading(true);

        try {
            // Simulating API call
            await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate delay
            setLoading(false);
            setPopupMessage(`Password reset link sent to ${email}`);
            setShowPopup(true);
        } catch (error) {
            console.error('Error resetting password:', error);
            setError('Failed to reset password'); // Handle network errors
            setLoading(false);
        }
    };

    const closePopup = () => {
        setShowPopup(false);
        setPopupMessage('');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Enter your email address</Text>
            <TextInput
                style={styles.input}
                placeholder="Email address"
                placeholderTextColor="#999"
                keyboardType="email-address"
                value={email}
                onChangeText={(text) => setEmail(text)}
            />
            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <TouchableOpacity style={styles.resetButton} onPress={handleResetPassword}>
                {loading ? (
                    <View>
                        <ActivityIndicator size="small" color="#fff" />
                    </View>
                ) : (
                    <Text style={styles.resetText}>Reset Password</Text>
                )}
            </TouchableOpacity>

            {/* Popup Modal */}
            <Modal visible={showPopup} transparent animationType="fade">
                <View style={[styles.popupContainer, isDark && { backgroundColor: 'rgba(0, 0, 0, 0.5)' }]}>
                    <View style={[styles.popup, isDark && { backgroundColor: '#010A0C' }]}>
                        <Text style={[styles.popupText, isDark && { color: '#fff' }]}>{popupMessage}</Text>
                        <TouchableOpacity style={styles.popupButton} onPress={closePopup}>
                            <Text style={styles.popupButtonText}>Close</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const getStyles = (isDark: boolean) => StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: isDark ? '#010A0C' : '#F8F7F4',
        padding: wp('5%'),
    },
    label: {
        color: isDark ? '#fff' : '#000',
        fontSize: wp('4.5%'),
        marginBottom: hp('2%'),
    },
    input: {
        width: '100%',
        height: hp('7.5%'),
        borderColor: isDark ? '#51514C' : '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: wp('2.5%'),
        marginBottom: hp('2.5%'),
        color: isDark ? '#fff' : '#000',
        backgroundColor: isDark ? '#51514C' : '#fff',
    },
    errorText: {
        color: 'red',
        fontSize: wp('3.5%'),
        marginBottom: hp('2%'),
    },
    resetButton: {
        backgroundColor: '#AEADA4',
        paddingVertical: hp('2.5%'),
        paddingHorizontal: wp('10%'),
        borderRadius: wp('25%'),
        marginTop: hp('2%'),
    },
    resetText: {
        color: isDark ? '#fff' : '#000',
        fontSize: wp('4.5%'),
        textAlign: 'center',
    },
    loaderContainer: {
        backgroundColor: '#12CCB7',
        paddingVertical: hp('2.5%'),
        paddingHorizontal: wp('10%'),
        borderRadius: wp('25%'),
    },
    popupContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
    },
    popup: {
        backgroundColor: '#fff',
        padding: wp('5%'),
        borderRadius: 8,
        width: wp('70%'),
        alignItems: 'center',
    },
    popupText: {
        fontSize: wp('4.5%'),
        marginBottom: hp('2%'),
        textAlign: 'center',
        color: isDark ? '#fff' : '#000',
    },
    popupButton: {
        backgroundColor: '#AEADA4',
        paddingVertical: hp('2%'),
        paddingHorizontal: wp('10%'),
        borderRadius: wp('25%'),
        marginTop: hp('2%'),
    },
    popupButtonText: {
        fontSize: wp('4.5%'),
        textAlign: 'center',
        color: isDark ? '#fff' : '#000',
    },
});

export default ForgotPasswordScreen;
