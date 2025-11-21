import Feather from '@expo/vector-icons/Feather';
import { yupResolver } from '@hookform/resolvers/yup';
import { Link, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as yup from 'yup';

import { Colors } from '@/constants/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { clearAuthError, loginUser } from '@/store/slices/authSlice';

type FormValues = {
  email: string;
  password: string;
};

const schema = yup.object({
  email: yup.string().email('Enter a valid email').required('Email is required'),
  password: yup.string().min(4, 'Password must be at least 4 characters').required(),
});

export default function LoginScreen() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { loading, error, isLoggedIn } = useAppSelector((state) => state.auth);
  const { mode } = useAppSelector((state) => state.theme);
  const palette = Colors[mode];

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: { email: '', password: '' },
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (isLoggedIn) {
      router.replace('/(tabs)');
    }
  }, [isLoggedIn, router]);

  useEffect(() => {
    return () => {
      dispatch(clearAuthError());
    };
  }, [dispatch]);

  const onSubmit = async (values: FormValues) => {
    const resultAction = await dispatch(loginUser(values));
    if (loginUser.fulfilled.match(resultAction)) {
      router.replace('/(tabs)');
    }
  };

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[styles.container, { backgroundColor: palette.background }]}>
      <View
        style={[
          styles.card,
          { backgroundColor: palette.card, borderColor: palette.border, borderWidth: 1 },
        ]}>
        <View style={[styles.accentDot, { backgroundColor: palette.secondary }]} />
        <View style={[styles.accentDotSmall, { backgroundColor: palette.accent }]} />
        <View style={styles.header}>
          <Feather name="layers" size={28} color={palette.tint} />
          <Text style={[styles.title, { color: palette.text }]}>CampusHub</Text>
          <Text style={[styles.subtitle, { color: palette.muted }]}> 
            Sign in to browse campus happenings and online courses.
          </Text>
        </View>

        <View style={styles.formGroup}>
          <Text style={[styles.label, { color: palette.muted }]}>Email</Text>
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[
                  styles.input,
                  { borderColor: palette.border, color: palette.text, backgroundColor: palette.card },
                ]}
                placeholder="name@example.com"
                placeholderTextColor={palette.muted}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            )}
          />
          {errors.email && <Text style={styles.errorText}>{errors.email.message}</Text>}
        </View>

        <View style={styles.formGroup}>
          <Text style={[styles.label, { color: palette.muted }]}>Password</Text>
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[
                  styles.input,
                  { borderColor: palette.border, color: palette.text, backgroundColor: palette.card },
                ]}
                placeholder="••••••••"
                placeholderTextColor={palette.muted}
                onBlur={onBlur}
                onChangeText={onChange}
                secureTextEntry
                value={value}
              />
            )}
          />
          {errors.password && <Text style={styles.errorText}>{errors.password.message}</Text>}
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <TouchableOpacity
          disabled={loading}
          onPress={handleSubmit(onSubmit)}
          style={[styles.button, { backgroundColor: palette.tint }]}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Login</Text>
          )}
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: palette.muted }]}>No account?</Text>
          <Link href="/(auth)/register" asChild>
            <TouchableOpacity>
              <Text style={[styles.link, { color: palette.tint }]}>Create one</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    padding: 22,
    borderRadius: 18,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  header: {
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  helper: {
    fontSize: 12,
  },
  formGroup: {
    marginTop: 10,
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
  },
  input: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    fontSize: 15,
  },
  errorText: {
    color: '#ef4444',
    fontSize: 12,
    marginTop: 2,
  },
  button: {
    marginTop: 18,
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginTop: 16,
  },
  footerText: {
    fontSize: 13,
  },
  link: {
    fontWeight: '700',
    fontSize: 13,
  },
  accentDot: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 100,
    right: -30,
    top: -40,
    opacity: 0.1,
  },
  accentDotSmall: {
    position: 'absolute',
    width: 70,
    height: 70,
    borderRadius: 60,
    left: -25,
    bottom: -30,
    opacity: 0.14,
  },
});
