import React from 'react';
import { SupabaseProvider } from './src/context/SupabaseContext';
import { supabase } from './src/services/supabase';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SupabaseProvider supabaseClient={supabase}>
      <AppNavigator />
    </SupabaseProvider>
  );
}