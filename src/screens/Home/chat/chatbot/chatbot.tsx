import React, { useState, useEffect } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, KeyboardAvoidingView, Platform, ImageBackground, FlatList,Image } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
}

let messageIdCounter = 0;

const generateUniqueId = () => `${Date.now()}-${messageIdCounter++}`;

const ChatbotScreen: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage: Message = { id: generateUniqueId(), text: input, sender: 'user' };
    setMessages(prevMessages => [...prevMessages, userMessage]);
    setInput('');

    // Simulate bot response
    const botMessage: Message = { id: generateUniqueId(), text: 'Asper InfoTech Bot: This is a bot response.', sender: 'bot' };
    setTimeout(() => {
      setMessages(prevMessages => [...prevMessages, botMessage]);
    }, 1000);
  };

  const renderItem = ({ item }: { item: Message }) => (
    <View key={item.id} style={[styles.messageContainer, item.sender === 'user' ? styles.userMessage : styles.botMessage]}>
      <Text style={styles.messageText}>{item.text}</Text>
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
    <ImageBackground source={require('/Users/mac/Atlantapet/src/assets/images/chatbot.png')} style={styles.backgroundImage}>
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
    </ImageBackground>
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
  messageContainer: {
    maxWidth: '70%',
    borderRadius: 20,
    padding: 10,
    marginVertical: 5,
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: 'lightgreen',
  },
  botMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#fff',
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
