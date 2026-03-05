import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { useAuth } from '../../context/AuthContext';
import { validateRegistration, ValidationErrors } from '../../utils/validators';
import { RegisterDto } from '@gymtracker/types';

interface Props {
  navigation: any;
}

export const RegisterScreen: React.FC<Props> = ({ navigation }) => {
  const { register, isLoading } = useAuth();
  const [formData, setFormData] = useState<RegisterDto>({
    email: '',
    password: '',
    dni: '',
    firstName: '',
    lastName: '',
  });
  const [errors, setErrors] = useState<ValidationErrors>({});

  const updateField = (field: keyof RegisterDto, value: string) => {
    setFormData({ ...formData, [field]: value });
    setErrors({ ...errors, [field]: undefined });
  };

  const handleRegister = async () => {
    const validationErrors = validateRegistration({
      email: formData.email,
      password: formData.password,
      dni: formData.dni,
      firstName: formData.firstName,
      lastName: formData.lastName,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const data = {
        ...formData,
        email: formData.email.toLowerCase().trim(),
      };
      await register(data);
    } catch (error: any) {
      const message = error.response?.data?.message || 'Registration failed. Please try again.';
      Alert.alert('Error', message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.content}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Join GymTracker and start your fitness journey</Text>

            <View style={styles.form}>
              <Input
                label="Email *"
                placeholder="your.email@example.com"
                value={formData.email}
                onChangeText={(text) => updateField('email', text)}
                error={errors.email}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />

              <Input
                label="Password *"
                placeholder="At least 6 characters"
                value={formData.password}
                onChangeText={(text) => updateField('password', text)}
                error={errors.password}
                secureTextEntry
              />

              <Input
                label="DNI *"
                placeholder="Your ID number"
                value={formData.dni}
                onChangeText={(text) => updateField('dni', text)}
                error={errors.dni}
                keyboardType="numeric"
              />

              <Input
                label="First Name *"
                placeholder="Your first name"
                value={formData.firstName}
                onChangeText={(text) => updateField('firstName', text)}
                error={errors.firstName}
                autoCapitalize="words"
              />

              <Input
                label="Last Name *"
                placeholder="Your last name"
                value={formData.lastName}
                onChangeText={(text) => updateField('lastName', text)}
                error={errors.lastName}
                autoCapitalize="words"
              />

              <Text style={styles.hint}>* Required fields</Text>

              <Button
                title="Create Account"
                onPress={handleRegister}
                loading={isLoading}
                fullWidth
                size="large"
              />
            </View>

            <View style={styles.footer}>
              <Text style={styles.footerText}>Already have an account? </Text>
              <Button
                title="Login"
                onPress={() => navigation.navigate('Login')}
                variant="outline"
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    padding: 24,
    paddingTop: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    marginBottom: 32,
  },
  form: {
    marginBottom: 24,
  },
  hint: {
    fontSize: 12,
    color: '#999999',
    marginBottom: 16,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#666666',
  },
});
