import AsyncStorage from '@react-native-async-storage/async-storage';

export const setSession = async (token: string, user: any) => {
  await AsyncStorage.multiSet([
    ['token', token],
    ['user', JSON.stringify(user)],
  ]);
};

export const clearSession = async () => {
  await AsyncStorage.clear();
};
