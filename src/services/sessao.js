import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
let tokenWeb = null;

// Login simplificado: gera o token da sessao e guarda para as proximas chamadas
export async function entrar(email) {
  const token = `tok_${email}_${Date.now()}`;
  if (Platform.OS === 'web') {
  globalThis.localStorage?.removeItem('token');
  tokenWeb = token;
} else {
  await SecureStore.setItemAsync('token', token);
}
  return token;
}

export async function obterToken() {
  if (Platform.OS === 'web') {
  return tokenWeb;
}

return SecureStore.getItemAsync('token');
}
