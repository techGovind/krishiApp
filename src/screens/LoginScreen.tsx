import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  ScrollView,
  ImageBackground 
} from 'react-native';
import { Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import{ COLORS } from '../constants/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const [mobile, setMobile] = useState<string>('');
  const [otp, setOtp] = useState<string>('');
  const [showOtp, setShowOtp] = useState<boolean>(false);

  const handleSendOtp = () => {
    if (mobile.length !== 10) {
      Alert.alert('Enter valid 10 digit mobile number');
      return;
    }

    // 🔹 API call to send OTP goes here
    setShowOtp(true);
  };

  const handleVerifyOtp = () => {
    if (otp.length !== 6) {
      Alert.alert('Enter valid OTP');
      return;
    }

    // 🔹 API call to verify OTP
    navigation.replace('Dashboard');
  };

  return (
   <View style={{ flex: 1,backgroundColor:'#ffff' }}>
    
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        
        {/* LOGO */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../assets/images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* FORM */}
        <View style={styles.formContainer}>
          <Text style={styles.title}></Text>

          {/* MOBILE NUMBER */}
          <TextInput
            placeholder="Enter Mobile Number"
            style={styles.input}
            keyboardType="phone-pad"
            maxLength={10}
            value={mobile}
            onChangeText={setMobile}
            placeholderTextColor={COLORS.BUTTON_BG}
            selectionColor={COLORS.BUTTON_BG}
            cursorColor={COLORS.BUTTON_BG}

          />

          {/* SEND OTP BUTTON */}
          {!showOtp && (
            <TouchableOpacity style={styles.button} onPress={handleSendOtp}>
              <Text style={styles.buttonText}>Sign In</Text>
            </TouchableOpacity>
          )}

          {/* OTP SECTION */}
          {showOtp && (
            <>
              <TextInput
                placeholder="Enter OTP"
                style={styles.input}
                keyboardType="number-pad"
                maxLength={6}
                value={otp}
                onChangeText={setOtp}
                placeholderTextColor={COLORS.BUTTON_BG}
                selectionColor={COLORS.BUTTON_BG}
                cursorColor={COLORS.BUTTON_BG}
              />

              <TouchableOpacity
                style={styles.button}
                onPress={handleVerifyOtp}
              >
                <Text style={styles.buttonText}>Verify OTP</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
        </ScrollView>
      </KeyboardAvoidingView>
     
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

    topBackground: {
    flex: 1,          // ✅ 1/3 of screen
    justifyContent: 'center',
    //alignItems: 'center',
  },

  logoContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 30,
  },

  logo: {
    width: 160,
    height: 160,
  },

  formContainer: {
    flex: 1,
    paddingHorizontal: 16,
   // backgroundColor: 'rgba(0, 0, 0, 0.3)'
  },

  title: {
    fontSize: 20,
    textAlign: 'left',
    marginBottom: 25,
    fontWeight: '600',
    color: COLORS.PRIMARY_TEXT,
  },

  input: {
    borderColor: COLORS.BUTTON_BG,
    borderRadius: 50,
    padding: 15,
    marginBottom: 15,
    borderWidth: 2,
    fontSize: 18,          // ✅ bigger text
   color: '#ffffff',     // ✅ white text
   fontWeight: '700', 
    
  },

  button: {
    backgroundColor: COLORS.BUTTON_BG,
    borderColor: COLORS.BUTTON_BG,
    borderWidth: 1,
    padding: 15,
    borderRadius: 50,
    marginTop: 10,
  },

  buttonText: {
    color: '#ffffff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },

  link: {
    marginTop: 20,
    textAlign: 'center',
    color: COLORS.PRIMARY_TEXT,
    fontSize: 14,
    fontWeight: '600',
  },

   background: {
     flex: 1,          // ✅ 1/3 of screen
    justifyContent: 'center',
    alignItems: 'center',
  },

});