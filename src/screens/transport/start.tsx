import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, Image, TextInput, TouchableOpacity, ScrollView, Alert, Linking } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import FontAwesomeIcon from 'react-native-vector-icons/FontAwesome';

const App = () => {
    const [city, setCity] = useState('');
    const [currentLocation, setCurrentLocation] = useState({
        latitude: 37.78825,
        longitude: -122.4324,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
    });

    const [selectedImage, setSelectedImage] = useState<number | null>(null);

    useEffect(() => {
        const getCurrentLocation = () => {
            Geolocation.getCurrentPosition(
                position => {
                    const { latitude, longitude } = position.coords;
                    setCurrentLocation({
                        latitude,
                        longitude,
                        latitudeDelta: 0.0922,
                        longitudeDelta: 0.0421,
                    });
                },
                error => {
                    console.log(error);
                    Alert.alert(
                        "Location Error",
                        "Unable to fetch location. Please make sure location services are enabled.",
                        [
                            {
                                text: "Cancel",
                                style: "cancel"
                            },
                            {
                                text: "OK",
                                onPress: () => Linking.openSettings() // Open device location settings
                            }
                        ],
                        { cancelable: false }
                    );
                },
                // { enableHighAccuracy: true, timeout: 20000, maximumAge: 1000 }
            );
        };

        const locationInterval = setInterval(() => {
            getCurrentLocation();
        }, 5000); // Check every 5 seconds

        getCurrentLocation();

        return () => clearInterval(locationInterval);
    }, []);

    const handleSubmit = () => {
        // Handle submit logic here
        console.log("Submitted!");
    };

    const handleImagePress = (index: number) => {
        setSelectedImage(index);
    };

    const images = [
        { source: require('/Users/mac/Atlantapet/src/assets/images/Comfort.jpeg'), name: 'Comford A/C' },
        { source: require('/Users/mac/Atlantapet/src/assets/images/UberX.jpeg'), name: 'Comford Mini' },
        { source: require('/Users/mac/Atlantapet/src/assets/images/UberXL.jpeg'), name: 'Ride Mini' },
        { source: require('/Users/mac/Atlantapet/src/assets/images/Comfort.jpeg'), name: 'Ride' },
        { source: require('/Users/mac/Atlantapet/src/assets/images/UberX.jpeg'), name: 'City to City' },
        { source: require('/Users/mac/Atlantapet/src/assets/images/bording.png'), name: 'Couriers' },
    ];

    return (
        <View style={styles.container}>
            <Text style={styles.cityText}>{city}</Text>
            <View style={styles.mapContainer}>
                <MapView
                    style={styles.map}
                    region={currentLocation}
                    showsUserLocation={true}
                >
                    <Marker
                        coordinate={{ latitude: currentLocation.latitude, longitude: currentLocation.longitude }}
                        title={"Current Location"}
                        description={"This is where you are"}
                    >
                        <View style={styles.markerWrap}>
                            <View style={styles.marker} />
                        </View>
                    </Marker>
                </MapView>
                <TouchableOpacity style={[styles.button, { justifyContent: 'flex-end' }]} onPress={() => Geolocation.requestAuthorization()}>
                    <FontAwesomeIcon name="location-arrow" size={20} color="white" />
                </TouchableOpacity>
            </View>
            <View style={styles.bottomSection}>
                <View style={styles.detailsWrapper}>
                    <ScrollView horizontal={true} style={styles.imagesRow}>
                        {images.map((image, index) => (
                            <View key={index} style={styles.imageContainer}>
                                <TouchableOpacity onPress={() => handleImagePress(index)}>
                                    <Image
                                        source={image.source}
                                        style={[
                                            styles.userImage,
                                            selectedImage === index && styles.selectedImage,
                                        ]}
                                    />
                                </TouchableOpacity>
                                <Text style={styles.imageName}>{image.name}</Text>
                            </View>
                        ))}
                    </ScrollView>
                    <View style={styles.detailItem}>
                        <Text style={styles.detailTitle}>PICKUP</Text>
                        <Text style={styles.detailText}>My current location</Text>
                    </View>
                    <View style={styles.detailItem}>
                        <Text style={styles.detailTitle}>DROP-OFF</Text>
                        <Text style={styles.detailText}>{city}</Text>
                    </View>
                    <View style={styles.formWrapper}>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter destination"
                            value={city}
                            onChangeText={setCity}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Additional notes"
                        />
                        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                            <Text style={styles.submitButtonText}>Submit</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    cityText: {
        fontSize: 20,
        textAlign: 'center',
        marginVertical: 10,
        color: 'black',
    },
    mapContainer: {
        flex: 2.5, // Adjust this value to control the map height
    },
    map: {
        ...StyleSheet.absoluteFillObject,
    },
    button: {
        position: 'absolute',
        bottom: 20,
        right: 20,
        backgroundColor: 'green',
        padding: 10,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    bottomSection: {
        flex: 2, // Adjust this value to control the bottom section height
        backgroundColor: '#EAFFE1',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.8,
        shadowRadius: 2,
        elevation: 1,
    },
    imagesRow: {
        flexDirection: 'row',
        marginBottom: 10,
    },
    imageContainer: {
        alignItems: 'center',
        marginRight: 10,
    },
    userImage: {
        width: 90,
        height: 55,
        borderRadius: 10,
    },
    selectedImage: {
        borderColor: 'blue',
        borderWidth: 2,
        backgroundColor: 'rgba(0, 0, 255, 0.3)',
    },
    imageName: {
        marginTop: 5,
        fontSize: 12,
        color: 'black',
    },
    detailsWrapper: {
        marginTop: 30,
    },
    detailItem: {
        marginBottom: 10,
    },
    detailTitle: {
        fontSize: 12,
        color: 'gray',
    },
    detailText: {
        fontSize: 16,
        color: 'black',
    },
    markerWrap: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    marker: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: 'yellow',
    },
    formWrapper: {
        marginTop: 20,
    },
    input: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        borderRadius: 5,
        marginBottom: 10,
        paddingHorizontal: 10,
    },
    submitButton: {
        backgroundColor: 'green',
        padding: 10,
        borderRadius: 15,
        marginTop: 10,
        alignItems: 'center',
        marginHorizontal: 120,
    },
    submitButtonText: {
        color: '#ffffff',
        fontSize: 16,
    },
});

export default App;
