import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, TextInput, useColorScheme } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/FontAwesome5';
// import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const WalkScheduleScreen: React.FC = () => {
  const colorScheme = useColorScheme();
  const navigation = useNavigation(); 
  const [repeatWeekly, setRepeatWeekly] = useState(false);
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showHomeAccess, setShowHomeAccess] = useState(false);
  const [hasFrontGate, setHasFrontGate] = useState(false);
  const [keyAccessOption, setKeyAccessOption] = useState<string | null>(null);

  const handlePayment = () => {
    navigation.navigate('Payment' as never);
  };

  const toggleDaySelection = (day: string) => {
    setSelectedDays(prevDays => 
      prevDays.includes(day) 
        ? prevDays.filter(d => d !== day)
        : [...prevDays, day]
    );
  };

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleConfirm = (date: Date) => {
    setSelectedDate(date);
    hideDatePicker();
  };

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { backgroundColor: colorScheme === 'dark' ? '#000' : '#fff' },
      ]}
    >
      <View style={[styles.premiumBanner, { marginTop: hp('5%'), marginBottom: hp('3%') }]}>
        <Icon name="crown" size={wp('5%')} color={colorScheme === 'dark' ? '#808080' : '#000'} style={styles.premiumIcon} />
        <Text style={[styles.premiumText, { color: colorScheme === 'dark' ? '#808080' : '#000' }]}>
          Atlanta! Premium - Save 5%+
        </Text>
      </View>

      <View style={[styles.option, { marginTop: hp('5%') }]}>
        <Text style={[styles.optionText, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>
          Repeat schedule weekly
        </Text>
        <Switch
          value={repeatWeekly}
          onValueChange={setRepeatWeekly}
        />
      </View>

      {repeatWeekly && (
        <View style={styles.daysContainer}>
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <TouchableOpacity
              key={day}
              style={[styles.dayButton, selectedDays.includes(day) && styles.dayButtonSelected]}
              onPress={() => toggleDaySelection(day)}
            >
              <Text style={[styles.dayText, { color: selectedDays.includes(day) ? '#fff' : '#000' }]}>{day}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      <TouchableOpacity style={[styles.option, { marginTop: hp('5%') }]} onPress={showDatePicker}>
        <Text style={[styles.optionText, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>
          Select date(s) and time
        </Text>
        {selectedDate && (
          <Text style={[styles.subText, { color: colorScheme === 'dark' ? '#bbb' : '#888' }]}>
            {selectedDate.toLocaleString()}
          </Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity style={[styles.option, { marginTop: hp('5%') }]}>
        <Text style={[styles.optionText, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>
          Caregiver preference
        </Text>
        <Text style={[styles.subText, { color: colorScheme === 'dark' ? '#bbb' : '#888' }]}>
          Pet Parent Match
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.option, { marginTop: hp('5%') }]} onPress={() => setShowHomeAccess(!showHomeAccess)}>
        <Text style={[styles.optionText, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>
          Set home access
        </Text>
      </TouchableOpacity>

      {showHomeAccess && (
        <View>
          <TextInput
            style={[styles.textInput, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}
            placeholder="Home address"
            placeholderTextColor={colorScheme === 'dark' ? '#bbb' : '#888'}
          />

          <TouchableOpacity
            style={styles.option}
            onPress={() => setHasFrontGate(!hasFrontGate)}
          >
            <Text style={[styles.optionText, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>
              I have a front gate
            </Text>
            <Icon name={hasFrontGate ? 'check-square' : 'square'} size={wp('5%')} color={colorScheme === 'dark' ? '#fff' : '#000'} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.option, { marginTop: hp('2%') }]} onPress={() => setKeyAccessOption(keyAccessOption === 'hidden_key' ? null : 'hidden_key')}>
            <Text style={[styles.optionText, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>
              Key in Atlanta!
            </Text>
          </TouchableOpacity>

          {keyAccessOption === 'hidden_key' && (
            <View style={styles.descriptionBox}>
              <Text style={[styles.descriptionText, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>
                Hidden key / Personal lockbox
              </Text>
              <TextInput
                style={[styles.textInput, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}
                placeholder="Enter description"
                placeholderTextColor={colorScheme === 'dark' ? '#bbb' : '#888'}
              />
            </View>
          )}

          <TouchableOpacity style={[styles.option, { marginTop: hp('2%') }]} onPress={() => setKeyAccessOption(keyAccessOption === 'doorman' ? null : 'doorman')}>
            <Text style={[styles.optionText, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>
              Key With Doorman
            </Text>
          </TouchableOpacity>

          {keyAccessOption === 'doorman' && (
            <View style={styles.descriptionBox}>
              <Text style={[styles.descriptionText, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>
                Key With Doorman
              </Text>
              <TextInput
                style={[styles.textInput, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}
                placeholder="Enter description"
                placeholderTextColor={colorScheme === 'dark' ? '#bbb' : '#888'}
              />
            </View>
          )}

          <TouchableOpacity style={[styles.option, { marginTop: hp('2%') }]} onPress={() => setKeyAccessOption(keyAccessOption === 'someone_home' ? null : 'someone_home')}>
            <Text style={[styles.optionText, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>
              Someone will be home
            </Text>
          </TouchableOpacity>

          {keyAccessOption === 'someone_home' && (
            <View style={styles.descriptionBox}>
              <Text style={[styles.descriptionText, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>
                Someone will be home
              </Text>
              <TextInput
                style={[styles.textInput, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}
                placeholder="Enter description"
                placeholderTextColor={colorScheme === 'dark' ? '#bbb' : '#888'}
              />
            </View>
          )}
        </View>
      )}

      <TouchableOpacity style={[styles.confirmButtonContainer, { marginTop: hp('10%') }]} onPress={handlePayment}>
        <Text style={styles.confirmButtonText}>Confirm details</Text>
      </TouchableOpacity>

      {/* <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="datetime"
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
      /> */}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: wp('5%'),
    flexGrow: 1,
  },
  premiumBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFEB3B',
    padding: wp('2%'),
    borderRadius: wp('1%'),
  },
  premiumIcon: {
    marginRight: wp('2%'),
  },
  premiumText: {
    fontWeight: 'bold',
    fontSize: wp('4%'),
  },
  option: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: hp('2%'),
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  optionText: {
    fontSize: wp('4%'),
  },
  subText: {
    fontSize: wp('3%'),
    marginTop: hp('1%'),
  },
  daysContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: hp('2%'),
  },
  dayButton: {
    width: wp('12%'),
    paddingVertical: hp('1%'),
    backgroundColor: '#eee',
    borderRadius: wp('2%'),
    alignItems: 'center',
    marginVertical: hp('0.5%'),
  },
  dayButtonSelected: {
    backgroundColor: '#00cc99',
  },
  dayText: {
    fontSize: wp('4%'),
  },
  confirmButtonContainer: {
    backgroundColor: '#00cc99',
    paddingVertical: hp('2%'),
    marginHorizontal: wp('12%'),
    borderRadius: wp('8%'),
    alignItems: 'center',
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: wp('4%'),
    fontWeight: 'bold',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: wp('2%'),
    padding: wp('2%'),
    paddingBottom: wp('12%'),
    marginTop: hp('2%'),
  },
  descriptionBox: {
    marginTop: hp('2%'),
  },
  descriptionText: {
    fontSize: wp('4%'),
    marginBottom: hp('1%'),
  },
});

export default WalkScheduleScreen;
