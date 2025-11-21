import { yupResolver } from '@hookform/resolvers/yup';
import Feather from '@expo/vector-icons/Feather';
import { Link, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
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
import { clearAuthError, registerUser } from '@/store/slices/authSlice';

type FormValues = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const schema = yup.object({
  name: yup.string().min(2, 'Please enter your name').required(),
  email: yup.string().email('Enter a valid email').required(),
  password: yup.string().min(6, 'Password must be at least 6 characters').required(),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required(),
});

export default function RegisterScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.auth);
  const { mode } = useAppSelector((state) => state.theme);
  const palette = Colors[mode];
  const [success, setSuccess] = useState('');

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    return () => {
      dispatch(clearAuthError());
      setSuccess('');
    };
  }, [dispatch]);

  const onSubmit = async (values: FormValues) => {
    setSuccess('');
    const resultAction = await dispatch(registerUser(values));
    if (registerUser.fulfilled.match(resultAction)) {
      setSuccess('Registration successful. You can now log in.');
      setTimeout(() => router.replace('/(auth)/login'), 600);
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
          <Feather name="user-plus" size={28} color={palette.tint} />
          <Text style={[styles.title, { color: palette.text }]}>Join CampusHub</Text>
          <Text style={[styles.subtitle, { color: palette.muted }]}>
            Register to save favourites and keep track of learning.
          </Text>
        </View>

        <View style={styles.formGroup}>
          <Text style={[styles.label, { color: palette.muted }]}>Name</Text>
          <Controller
            control={control}
            name="name"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[
                  styles.input,
                  { borderColor: palette.border, color: palette.text, backgroundColor: palette.card },
                ]}
                placeholder="Jane Doe"
                placeholderTextColor={palette.muted}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
            )}
          />
          {errors.name && <Text style={styles.errorText}>{errors.name.message}</Text>}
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
                placeholder="jane@campus.edu"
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

        <View style={styles.inputRow}>
          <View style={[styles.rowItem, styles.formGroup]}>
            <Text style={[styles.label, { color: palette.muted }]}>Password</Text>
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[
                    styles.input,
                    {
                      borderColor: palette.border,
                      color: palette.text,
                      backgroundColor: palette.card,
                    },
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

          <View style={[styles.rowItem, styles.formGroup]}>
            <Text style={[styles.label, { color: palette.muted }]}>Confirm</Text>
            <Controller
              control={control}
              name="confirmPassword"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[
                    styles.input,
                    {
                      borderColor: palette.border,
                      color: palette.text,
                      backgroundColor: palette.card,
                    },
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
            {errors.confirmPassword && (
              <Text style={styles.errorText}>{errors.confirmPassword.message}</Text>
            )}
          </View>
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}
        {success ? <Text style={[styles.successText, { color: palette.success }]}>{success}</Text> : null}

        <TouchableOpacity
          disabled={loading}
          onPress={handleSubmit(onSubmit)}
          style={[styles.button, { backgroundColor: palette.tint }]}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Register</Text>
          )}
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: palette.muted }]}>Already have an account?</Text>
          <Link href="/(auth)/login" asChild>
            <TouchableOpacity>
              <Text style={[styles.link, { color: palette.tint }]}>Login</Text>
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
    maxWidth: 520,
    padding: 22,
    borderRadius: 18,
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
  inputRow: {
    flexDirection: 'row',
    gap: 10,
  },
  rowItem: {
    flex: 1,
  },
  errorText: {
    color: '#ef4444',
    fontSize: 12,
    marginTop: 2,
  },
  successText: {
    fontSize: 13,
    marginTop: 6,
    fontWeight: '700',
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
