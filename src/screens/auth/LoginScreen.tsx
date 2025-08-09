import React from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { LoginForm } from '../../components/auth/LoginForm';
import { theme } from '../../constants/theme';

export const LoginScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <LoginForm />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
  },
});
