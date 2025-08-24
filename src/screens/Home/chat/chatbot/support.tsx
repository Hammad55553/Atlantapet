import React, { useState, useEffect } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, KeyboardAvoidingView, Platform, FlatList, Image } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  image: any; // Image property is no longer optional
}

let messageIdCounter = 0;

const generateUniqueId = () => `${Date.now()}-${messageIdCounter++}`;

const ChatbotScreen: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { id: generateUniqueId(), text: "Hi there! \n \nPlease describe how we can help you today.", sender: 'bot', image: require('/Users/mac/Atlantapet/src/assets/images/3d.png') }
  ]);

  const botResponses = [
    { text: "Hello! How can I assist you today?", image: require('/Users/mac/Atlantapet/src/assets/images/3d.png') },
    { text: "Please provide more details so I can help you better.", image: require('/Users/mac/Atlantapet/src/assets/images/3d.png') },
    { text: "Here is some information that might be useful for you.", image: require('/Users/mac/Atlantapet/src/assets/images/3d.png') },
    { text: "Thank you for reaching out to us!", image: require('/Users/mac/Atlantapet/src/assets/images/3d.png') },
    { text: "Our team is here to assist you with any queries.", image: require('/Users/mac/Atlantapet/src/assets/images/3d.png') },
    { text: "Can you please specify your issue?", image: require('/Users/mac/Atlantapet/src/assets/images/3d.png') },
    { text: "We appreciate your patience.", image: require('/Users/mac/Atlantapet/src/assets/images/3d.png') },
    { text: "Your feedback is valuable to us.", image: require('/Users/mac/Atlantapet/src/assets/images/3d.png') },
    { text: "Is there anything else we can help you with?", image: require('/Users/mac/Atlantapet/src/assets/images/3d.png') },
    { text: "Feel free to ask any questions.", image: require('/Users/mac/Atlantapet/src/assets/images/3d.png') },
    { text: "Our support team will get back to you shortly.", image: require('/Users/mac/Atlantapet/src/assets/images/3d.png') },
    { text: "We are working on your request.", image: require('/Users/mac/Atlantapet/src/assets/images/3d.png') },
    { text: "Here’s the information you requested.", image: require('/Users/mac/Atlantapet/src/assets/images/3d.png') },
    { text: "We are here to help you 24/7.", image: require('/Users/mac/Atlantapet/src/assets/images/3d.png') },
    { text: "Your satisfaction is our priority.", image: require('/Users/mac/Atlantapet/src/assets/images/3d.png') },
    { text: "Please let us know if you need further assistance.", image: require('/Users/mac/Atlantapet/src/assets/images/3d.png') },
    { text: "We apologize for any inconvenience caused.", image: require('/Users/mac/Atlantapet/src/assets/images/3d.png') },
    { text: "Thank you for your cooperation.", image: require('/Users/mac/Atlantapet/src/assets/images/3d.png') },
    { text: "Have a great day ahead!", image: require('/Users/mac/Atlantapet/src/assets/images/3d.png') },
    { text: "We are always here to assist you.", image: require('/Users/mac/Atlantapet/src/assets/images/3d.png') }
  ];

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage: Message = { 
      id: generateUniqueId(), 
      text: input, 
      sender: 'user', 
      image: require('/Users/mac/Atlantapet/src/assets/images/user.png') // Add user image here
    };
    setMessages(prevMessages => [...prevMessages, userMessage]);
    setInput('');

    // Simulate bot response after a delay
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * botResponses.length);
      const botResponse = botResponses[randomIndex];
      const botMessage: Message = { 
        id: generateUniqueId(), 
        text: botResponse.text, 
        sender: 'bot', 
        image: botResponse.image 
      };
      setMessages(prevMessages => [...prevMessages, botMessage]);
    }, 1000);
  };

  const renderItem = ({ item }: { item: Message }) => (
    <View key={item.id} style={[styles.messageWrapper, item.sender === 'user' ? styles.userWrapper : styles.botWrapper]}>
      {item.sender === 'bot' && <Image source={item.image} style={styles.messageImage} />}
      <View style={[styles.messageContainer, item.sender === 'user' ? styles.userMessage : styles.botMessage]}>
        <Text style={styles.messageText}>{item.text}</Text>
      </View>
      {item.sender === 'user' && <Image source={item.image} style={styles.messageImage} />}
    </View>
  );

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100); // Adjust delay if necessary to ensure smooth scrolling
  };

  const flatListRef = React.useRef<FlatList | null>(null);

  return (
    // <ImageBackground source={require('/Users/mac/Atlantapet/src/assets/images/chatbot.png')} style={styles.backgroundImage}>
      <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.messageList}
          onContentSizeChange={scrollToBottom}
        />
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Type a message"
            value={input}
            onChangeText={setInput}
            onSubmitEditing={sendMessage} // Optional: Send message on submit
            returnKeyType="send" // Change keyboard return key to 'send'
          />
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Icon name="send" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    // </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    resizeMode: 'repeat', // or 'stretch' as per your requirement
  },
  container: {
    flex: 1,
    justifyContent: 'flex-end', // To align chat at the bottom
    paddingHorizontal: wp('4%'),
    paddingVertical: hp('2%'),
  },
  messageList: {
    flexGrow: 1,
    justifyContent: 'flex-end', // Ensure messages align at the bottom
  },
  messageWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
  },
  userWrapper: {
    justifyContent: 'flex-end',
  },
  botWrapper: {
    justifyContent: 'flex-start',
  },
  messageContainer: {
    maxWidth: '70%',
    borderRadius: 20,
    padding: 10,
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: 'lightgreen',
    marginLeft: 10, // Add margin to the left to accommodate the image
  },
  botMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#fff',
    marginRight: 10, // Add margin to the right to accommodate the image
  },
  messageImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  messageText: {
    color: '#000',
  },
  inputContainer: {
    flexDirection: 'row',
    paddingHorizontal: wp('4%'),
    paddingVertical: hp('1%'),
    backgroundColor: 'rgba(255, 255, 255, 0.8)', // Semi-transparent white background for input area
    borderTopWidth: 1,
    borderColor: '#ccc',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 20,
    paddingHorizontal: 10,
    backgroundColor: '#fff', // White background for text input
  },
  sendButton: {
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
    backgroundColor: '#007AFF',
    borderRadius: 20,
    padding: 10,
  },
});

export default ChatbotScreen;
