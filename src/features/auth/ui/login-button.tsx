import { StyleSheet, Text, TouchableOpacity } from 'react-native';

const LoginButton = () => {
  return (
    <TouchableOpacity style={styles.color}>
      <Text style={styles.fontColor}>Log In</Text>
    </TouchableOpacity>
  );
};

export default LoginButton;

const styles = StyleSheet.create({
  fontColor: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  color: {
    marginTop: 15,
    backgroundColor: '#97b16f',
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'Roboto-Regular',
    width: 200,
    borderRadius: 3,
  },
});
