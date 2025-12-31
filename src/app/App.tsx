import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';

import { store } from '../store';
import AppNavigation from './AppNavigation';
import { getAuthSession } from '../utils/storage';
import { restoreSession } from '../feature/auth/authSlice';

const App = () => {
  useEffect(() => {
    const restoreAuth = async () => {
      const session = await getAuthSession();
      if (session) {
        store.dispatch(restoreSession(session));
      }
    };

    restoreAuth();
  }, []);

  return (
    <Provider store={store}>
      <NavigationContainer>
        <AppNavigation />
      </NavigationContainer>
    </Provider>
  );
};

export default App;
