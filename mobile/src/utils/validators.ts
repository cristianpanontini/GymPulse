export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): boolean => {
  return password.length >= 6;
};

export const validateDNI = (dni: string): boolean => {
  return dni.length >= 6 && dni.length <= 10;
};

export const validateName = (name: string): boolean => {
  return name.trim().length >= 2;
};

export const validateAge = (age: number): boolean => {
  return age >= 13 && age <= 100;
};

export const validateWeight = (weight: number): boolean => {
  return weight > 0 && weight <= 500;
};

export const validateHeight = (height: number): boolean => {
  return height > 0 && height <= 300;
};

export interface ValidationErrors {
  email?: string;
  password?: string;
  dni?: string;
  firstName?: string;
  lastName?: string;
  age?: string;
  weight?: string;
  height?: string;
}

export const validateRegistration = (data: {
  email: string;
  password: string;
  dni: string;
  firstName: string;
  lastName: string;
}): ValidationErrors => {
  const errors: ValidationErrors = {};

  if (!validateEmail(data.email)) {
    errors.email = 'Invalid email address';
  }

  if (!validatePassword(data.password)) {
    errors.password = 'Password must be at least 6 characters';
  }

  if (!validateDNI(data.dni)) {
    errors.dni = 'DNI must be between 6-10 characters';
  }

  if (!validateName(data.firstName)) {
    errors.firstName = 'First name must be at least 2 characters';
  }

  if (!validateName(data.lastName)) {
    errors.lastName = 'Last name must be at least 2 characters';
  }

  return errors;
};

export const validateProfileUpdate = (data: {
  age?: number;
  weight?: number;
  height?: number;
}): ValidationErrors => {
  const errors: ValidationErrors = {};

  if (data.age !== undefined && !validateAge(data.age)) {
    errors.age = 'Age must be between 13 and 100';
  }

  if (data.weight !== undefined && !validateWeight(data.weight)) {
    errors.weight = 'Weight must be between 1-500 kg';
  }

  if (data.height !== undefined && !validateHeight(data.height)) {
    errors.height = 'Height must be between 1-300 cm';
  }

  return errors;
};
