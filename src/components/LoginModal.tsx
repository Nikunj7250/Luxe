import React, { memo, useCallback, useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useAppDispatch } from '../store/hooks';
import {
  loginFailure,
  loginStart,
  loginSuccess,
} from '../feature/auth/authSlice';
import { saveAuthSession } from '../utils/storage';

interface LoginModalProps {
  visible: boolean;
  onClose: () => void;
  onSuccess?: () => void; // retry action
}

const VALID_EMAILS = ['test@zignuts.com', 'practical@zignuts.com'];
const VALID_PASSWORD = '123456';

const LoginModal: React.FC<LoginModalProps> = ({
  visible,
  onClose,
  onSuccess,
}) => {
  const dispatch = useAppDispatch();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState('');

  const handleLogin = useCallback(async () => {
    dispatch(loginStart());

    // mock validation
    if (!VALID_EMAILS.includes(email) || password !== VALID_PASSWORD) {
      const errorMsg = 'Invalid email or password';
      dispatch(loginFailure(errorMsg));
      setLocalError(errorMsg);
      return;
    }
    onClose()
    const authData = {
      token: 'mock-token-123',
      user: { email },
    };
   
    dispatch(loginSuccess(authData));
    await saveAuthSession(authData);

    setEmail('');
    setPassword('');
    setLocalError('');
    onSuccess?.();

    onClose?.();
  }, [dispatch, email, password, onClose, onSuccess,visible]);

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>You need to login to continue</Text>

          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            style={styles.input}
          />

          <TextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={styles.input}
          />

          {!!localError && <Text style={styles.error}>{localError}</Text>}

          <View style={styles.buttonRow}>
            <TouchableOpacity onPress={onClose} style={styles.cancelBtn}>
              <Text>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleLogin} style={styles.loginBtn}>
              <Text style={styles.loginText}>Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default memo(LoginModal);


const styles = StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.4)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    container: {
      width: '85%',
      backgroundColor: '#fff',
      borderRadius: 12,
      padding: 16,
    },
    title: {
      fontSize: 16,
      fontWeight: '600',
      marginBottom: 12,
      textAlign: 'center',
    },
    input: {
      borderWidth: 1,
      borderColor: '#ddd',
      borderRadius: 8,
      padding: 10,
      marginBottom: 10,
    },
    error: {
      color: 'red',
      marginBottom: 8,
      fontSize: 13,
    },
    buttonRow: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      marginTop: 12,
    },
    cancelBtn: {
      padding: 10,
      marginRight: 12,
    },
    loginBtn: {
      backgroundColor: '#000',
      padding: 10,
      borderRadius: 8,
    },
    loginText: {
      color: '#fff',
      fontWeight: '600',
    },
  });
  