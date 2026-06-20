/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import './global.css';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import FacebookHomePage from './src/features/home/screens/home';
// import Login from './src/features/auth/screens/login';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      {/* <Login /> */}
      {/* <FacebookSplashScreen /> */}
      <FacebookHomePage />
    </SafeAreaProvider>
  );
}

export default App;
