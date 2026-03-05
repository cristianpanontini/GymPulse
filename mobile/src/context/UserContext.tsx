import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { User, UpdateProfileDto } from '@gymtracker/types';
import * as usersService from '../services/users.service';
import * as storage from '../utils/storage';
import { useAuth } from './AuthContext';

interface UserContextData {
  user: User | null;
  isLoading: boolean;
  fetchProfile: () => Promise<void>;
  updateProfile: (data: UpdateProfileDto) => Promise<void>;
}

const UserContext = createContext<UserContextData>({} as UserContextData);

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const { isAuthenticated, token } = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      loadStoredUser();
    } else {
      setUser(null);
    }
  }, [isAuthenticated]);

  const loadStoredUser = async () => {
    try {
      const storedUser = await storage.getUser();
      if (storedUser) {
        setUser(storedUser);
      } else {
        await fetchProfile();
      }
    } catch (error) {
      console.error('Error loading stored user:', error);
    }
  };

  const fetchProfile = async () => {
    setIsLoading(true);
    try {
      const response = await usersService.getProfile();
      if (response.data) {
        setUser(response.data);
        await storage.setUser(response.data);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updateProfile = async (data: UpdateProfileDto) => {
    setIsLoading(true);
    try {
      const response = await usersService.updateProfile(data);
      if (response.data) {
        setUser(response.data);
        await storage.setUser(response.data);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <UserContext.Provider
      value={{
        user,
        isLoading,
        fetchProfile,
        updateProfile,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
