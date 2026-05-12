import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { Platform } from 'react-native';
import 'react-native-url-polyfill/auto';

const supabaseUrl = 'https://wjcegwhwewittionqtkr.supabase.co';
const supabaseAnonKey = 'sb_publishable__2LACaTwxdh_VLGl13A3aw_-QaeKr9n';

export const supabase = createClient(
    supabaseUrl,
    supabaseAnonKey,
    {
        auth: {
            storage: Platform.OS === 'web' ? undefined : AsyncStorage,
            autoRefreshToken: Platform.OS !== 'web',
            persistSession: Platform.OS !== 'web',
            detectSessionInUrl: false,
        },
    }
);
