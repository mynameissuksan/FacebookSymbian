/* eslint-disable react-native/no-inline-styles */

import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LoginForm from '../components/login-form';
import { AppBar } from '../components/appbar';
import Details from '../components/details';

const Login = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <AppBar />

        <View style={{ flex: 1 }}>
          <LoginForm />
          <Details />
        </View>

        <View
          style={{
            alignItems: 'center',
            backgroundColor: '#3f68af',
            height: 50,
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingHorizontal: 6,
          }}
        >
          <Text
            style={{
              fontSize: 20,
              fontWeight: 400,
              color: '#fff',
              letterSpacing: 2,
              fontFamily: 'Roboto-Regular',
            }}
          >
            Help
          </Text>
          <Text
            style={{
              fontSize: 20,
              fontWeight: 400,
              color: '#fff',
              letterSpacing: 2,
              fontFamily: 'Roboto-Regular',
            }}
          >
            Exit
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Login;
