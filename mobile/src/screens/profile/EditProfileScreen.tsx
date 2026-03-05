import React, { useState, useEffect } from 'react';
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
import { useUser } from '../../context/UserContext';
import { validateProfileUpdate, ValidationErrors } from '../../utils/validators';
import { UpdateProfileDto } from '@gymtracker/types';

interface Props {
  navigation: any;
}

export const EditProfileScreen: React.FC<Props> = ({ navigation }) => {
  const { user, updateProfile, isLoading } = useUser();
  const [formData, setFormData] = useState<UpdateProfileDto>({});
  const [errors, setErrors] = useState<ValidationErrors>({});

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || undefined,
        lastName: user.lastName || undefined,
        age: user.age || undefined,
        weight: user.weight || undefined,
        height: user.height || undefined,
        sex: user.sex || undefined,
        experienceLevel: user.experienceLevel || undefined,
        fitnessGoal: user.fitnessGoal || undefined,
      });
    }
  }, [user]);

  const updateField = (field: keyof UpdateProfileDto, value: any) => {
    setFormData({ ...formData, [field]: value });
    setErrors({ ...errors, [field]: undefined });
  };

  const handleSave = async () => {
    const validationErrors = validateProfileUpdate({
      age: formData.age,
      weight: formData.weight,
      height: formData.height,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      await updateProfile(formData);
      Alert.alert('Success', 'Profile updated successfully', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to update profile. Please try again.';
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
            <Text style={styles.title}>Edit Profile</Text>
            <Text style={styles.subtitle}>Update your personal and fitness information</Text>

            <View style={styles.form}>
              <Text style={styles.sectionTitle}>Personal Information</Text>

              <Input
                label="First Name"
                placeholder="Your first name"
                value={formData.firstName}
                onChangeText={(text) => updateField('firstName', text)}
                error={errors.firstName}
                autoCapitalize="words"
              />

              <Input
                label="Last Name"
                placeholder="Your last name"
                value={formData.lastName}
                onChangeText={(text) => updateField('lastName', text)}
                error={errors.lastName}
                autoCapitalize="words"
              />

              <Input
                label="Age"
                placeholder="Your age"
                value={formData.age?.toString()}
                onChangeText={(text) => updateField('age', text ? parseInt(text) : undefined)}
                error={errors.age}
                keyboardType="numeric"
              />

              <Text style={styles.sectionTitle}>Physical Stats</Text>

              <Input
                label="Weight (kg)"
                placeholder="Your weight in kilograms"
                value={formData.weight?.toString()}
                onChangeText={(text) => updateField('weight', text ? parseFloat(text) : undefined)}
                error={errors.weight}
                keyboardType="decimal-pad"
              />

              <Input
                label="Height (cm)"
                placeholder="Your height in centimeters"
                value={formData.height?.toString()}
                onChangeText={(text) => updateField('height', text ? parseFloat(text) : undefined)}
                error={errors.height}
                keyboardType="decimal-pad"
              />

              <Text style={styles.sectionTitle}>Fitness Information</Text>

              <Text style={styles.hint}>
                Experience and goal information can be updated here in future versions
              </Text>

              <Button
                title="Save Changes"
                onPress={handleSave}
                loading={isLoading}
                fullWidth
                size="large"
              />

              <Button
                title="Cancel"
                onPress={() => navigation.goBack()}
                variant="outline"
                fullWidth
                style={styles.cancelButton}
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    marginTop: 8,
    marginBottom: 16,
  },
  hint: {
    fontSize: 12,
    color: '#999999',
    fontStyle: 'italic',
    marginBottom: 16,
  },
  cancelButton: {
    marginTop: 8,
  },
});
