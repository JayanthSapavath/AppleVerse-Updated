import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo
} from 'react';

import { onAuthChange } from '../firebase/auth';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profileData, setProfileData] = useState({
    bio: '',
    location: '',
    interests: [],
    preferences: {
      newsletter: false,
      notifyReplies: false,
      productUpdates: false,
      profilePublic: false
    }
  });

  // Hydrate from localStorage on mount
  useEffect(() => {
    const raw = localStorage.getItem("av_user");
    if (raw) {
      try {
        const savedUser = JSON.parse(raw);
        setUser(savedUser);
      } catch (error) {
        console.error('Failed to parse saved user data:', error);
        localStorage.removeItem("av_user");
      }
    }
  }, []);

  // Persist user to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem("av_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("av_user");
    }
  }, [user]);

  // Function to fetch user profile picture from our database
  const fetchUserProfilePicture = async (userId) => {
    try {
      const response = await fetch(`http://localhost:5001/api/profile-picture/info/${userId}`);
      if (response.ok) {
        const data = await response.json();
        return data.photoURL;
      }
    } catch (error) {
      console.error('Failed to fetch profile picture:', error);
    }
    return null;
  };

  // Function to refresh user profile picture from database
  const refreshUserProfilePicture = useCallback(async () => {
    if (user?.uid) {
      const dbPhotoURL = await fetchUserProfilePicture(user.uid);
      if (dbPhotoURL !== user.photoURL) {
        setUser(prev => ({ ...prev, photoURL: dbPhotoURL }));
      }
    }
  }, [user?.uid, user?.photoURL]);

  useEffect(() => {
    const unsubscribe = onAuthChange(async (firebaseUser) => {
      if (firebaseUser) {
        // Fetch profile picture from our database FIRST
        const dbPhotoURL = await fetchUserProfilePicture(firebaseUser.uid);
        
        // Check localStorage for cached photo version
        const cachedPhotoURL = localStorage.getItem('userPhotoURL');
        const cachedPhotoVersion = localStorage.getItem('userPhotoVersion');
        
        const userData = {
          uid: firebaseUser.uid,
          displayName: firebaseUser.displayName || firebaseUser.email.split('@')[0],
          email: firebaseUser.email,
          emailVerified: firebaseUser.emailVerified,
          photoURL: dbPhotoURL || cachedPhotoURL || firebaseUser.photoURL, // Prioritize database, then cache, then Firebase
          photoVersion: cachedPhotoVersion || Date.now()
        };
        
        setUser(userData);

        // Load profile data from localStorage if exists
        const savedProfile = localStorage.getItem(`profile_${firebaseUser.uid}`);
        if (savedProfile) {
          setProfileData(JSON.parse(savedProfile));
        }
      } else {
        setUser(null);
        setProfileData({
          bio: '',
          location: '',
          interests: [],
          preferences: {
            newsletter: false,
            notifyReplies: false,
            productUpdates: false,
            profilePublic: false
          }
        });
        // Clear cached photo data on logout
        localStorage.removeItem('userPhotoURL');
        localStorage.removeItem('userPhotoVersion');
      }
    });

    return () => unsubscribe();
  }, []);

  // Refresh profile picture on component mount
  useEffect(() => {
    if (user?.uid) {
      refreshUserProfilePicture();
    }
  }, [user?.uid, refreshUserProfilePicture]);

  // Periodic refresh of profile picture to ensure consistency
  useEffect(() => {
    if (user?.uid) {
      const interval = setInterval(async () => {
        await refreshUserProfilePicture();
      }, 30000); // Refresh every 30 seconds

      return () => clearInterval(interval);
    }
  }, [user?.uid, refreshUserProfilePicture]);

  const updateProfile = (updates) => {
    if (user) {
      const newProfileData = { ...profileData, ...updates };
      setProfileData(newProfileData);
      localStorage.setItem(`profile_${user.uid}`, JSON.stringify(newProfileData));
      return true;
    }
    return false;
  };

  const updatePreferences = (updates) => {
    if (user) {
      const newPreferences = { ...profileData.preferences, ...updates };
      const newProfileData = { ...profileData, preferences: newPreferences };
      setProfileData(newProfileData);
      localStorage.setItem(`profile_${user.uid}`, JSON.stringify(newProfileData));
      return true;
    }
    return false;
  };

  const updateUserProfile = async (updates) => {
    if (user) {
      // Add timestamp for cache-busting when photoURL is updated
      const updatedUser = { 
        ...user, 
        ...updates,
        ...(updates.photoURL && { avatarVersion: Date.now() })
      };
      setUser(updatedUser);
      
      // Update Firebase user profile if needed (only for displayName, not photoURL)
      if (updates.displayName) {
        try {
          const { updateProfile: firebaseUpdateProfile } = await import('../firebase/auth');
          await firebaseUpdateProfile({ displayName: updates.displayName });
        } catch (error) {
          console.error('Failed to update Firebase profile:', error);
        }
      }
      
      return true;
    }
    return false;
  };

  const value = useMemo(() => ({
    user,
    setUser,
    profileData,
    updateProfile,
    updatePreferences,
    updateUserProfile,
    refreshUserProfilePicture,
    isLoggedIn: !!user
  }), [user, profileData, refreshUserProfilePicture]);
  

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};
