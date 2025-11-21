import Feather from '@expo/vector-icons/Feather';
import { useRouter } from 'expo-router';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors } from '@/constants/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { logoutUser, updateUser } from '@/store/slices/authSlice';
import { toggleTheme } from '@/store/slices/themeSlice';
import { useState } from 'react';

export default function ProfileScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const { user } = useAppSelector((state) => state.auth);
  const favCount = useAppSelector((state) => state.favourites.items.length);
  const { mode } = useAppSelector((state) => state.theme);

  const palette = Colors[mode];

  // local states
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");

  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const handleLogout = async () => {
    await dispatch(logoutUser());
    router.replace('/(auth)/login');
  };

  const handleSave = () => {
    // Simple validation
    if (newPass && newPass !== confirmPass) {
      alert("New passwords do not match!");
      return;
    }

    dispatch(updateUser({ name, email }));

    alert("Profile updated successfully!");
  };

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[styles.container, { backgroundColor: palette.background }]}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          <View
            style={[
              styles.card,
              { backgroundColor: palette.card, borderColor: palette.border, shadowColor: palette.tint },
            ]}
          >

            {/* Header */}
            <View style={styles.headerRow}>
              <View style={[styles.avatar, { backgroundColor: palette.badge }]}>
                <Feather name="user" size={26} color={palette.tint} />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={[styles.name, { color: palette.text }]}>{user?.name ?? "Student"}</Text>
                <Text style={[styles.email, { color: palette.muted }]}>{user?.email ?? "Logged in"}</Text>
              </View>

              <View style={[styles.tag, { backgroundColor: palette.badge }]}>
                <Text style={[styles.tagText, { color: palette.tint }]}>Active</Text>
              </View>
            </View>

            {/* Stats */}
            <View style={styles.statsRow}>
              <View style={[styles.statCard, { backgroundColor: palette.hero }]}>
                <Text style={[styles.statValue, { color: palette.tint }]}>{favCount}</Text>
                <Text style={[styles.statLabel, { color: palette.muted }]}>Favourites</Text>
              </View>

              <View style={[styles.statCard, { backgroundColor: palette.overlay }]}>
                <Text style={[styles.statValue, { color: palette.secondary }]}>Education</Text>
                <Text style={[styles.statLabel, { color: palette.muted }]}>Focus</Text>
              </View>
            </View>

            {/* 🚀 Editable Fields */}
            <Text style={[styles.sectionTitle, { color: palette.text }]}>Personal Details</Text>

            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Enter your name"
              style={[styles.input, { backgroundColor: palette.card, color: palette.text, borderColor: palette.border }]}
              placeholderTextColor={palette.muted}
            />

            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Enter email"
              style={[styles.input, { backgroundColor: palette.card, color: palette.text, borderColor: palette.border }]}
              placeholderTextColor={palette.muted}
              autoCapitalize="none"
              keyboardType="email-address"
            />

            {/* Change Password */}
            <Text style={[styles.sectionTitle, { color: palette.text }]}>Change Password</Text>

            <TextInput
              value={oldPass}
              onChangeText={setOldPass}
              placeholder="Current password"
              secureTextEntry
              style={[styles.input, { backgroundColor: palette.card, color: palette.text, borderColor: palette.border }]}
              placeholderTextColor={palette.muted}
            />

            <View style={styles.passRow}>
              <View style={styles.flexCol}>
                <TextInput
                  value={newPass}
                  onChangeText={setNewPass}
                  placeholder="New password"
                  secureTextEntry
                  style={[styles.input, { backgroundColor: palette.card, color: palette.text, borderColor: palette.border }]}
                  placeholderTextColor={palette.muted}
                />
              </View>
              <View style={styles.flexCol}>
                <TextInput
                  value={confirmPass}
                  onChangeText={setConfirmPass}
                  placeholder="Confirm new password"
                  secureTextEntry
                  style={[styles.input, { backgroundColor: palette.card, color: palette.text, borderColor: palette.border }]}
                  placeholderTextColor={palette.muted}
                />
              </View>
            </View>

            {/* Dark Mode Toggle */}
            <View style={styles.row}>
              <View style={styles.rowLeft}>
                <Feather name="moon" size={18} color={palette.muted} />
                <Text style={[styles.rowLabel, { color: palette.text }]}>Dark mode</Text>
              </View>

              <Switch
                value={mode === 'dark'}
                onValueChange={() => { dispatch(toggleTheme()); }}
                thumbColor={mode === 'dark' ? palette.tint : '#f8fafc'}
                trackColor={{ false: palette.border, true: palette.tint }}
              />
            </View>

            {/* Actions Row: Save + Logout side by side */}
            <View style={styles.actionRow}>
              <TouchableOpacity
                onPress={handleSave}
                style={[styles.actionBtn, styles.saveBtn, { backgroundColor: palette.tint }]}
              >
                <Feather name="save" size={18} color="#fff" />
                <Text style={styles.saveBtnText}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleLogout}
                style={[styles.actionBtn, styles.logout, { backgroundColor: '#ef4444' }]}
              >
                <Feather name="log-out" size={18} color="#fff" />
                <Text style={styles.logoutText}>Logout</Text>
              </TouchableOpacity>
            </View>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/* --------------------------- STYLES --------------------------- */
const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },

  card: {
    flex: 1,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    gap: 16,
  },

  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },

  avatar: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },

  name: { fontSize: 20, fontWeight: '800' },
  email: { fontSize: 14, marginTop: 2 },

  tag: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  tagText: { fontWeight: '700' },

  statsRow: { flexDirection: 'row', gap: 12 },

  statCard: { flex: 1, padding: 14, borderRadius: 14 },
  statValue: { fontSize: 16, fontWeight: '800' },
  statLabel: { marginTop: 6, fontSize: 13 },

  sectionTitle: { fontSize: 16, fontWeight: '800', marginTop: 10 },

  input: {
    width: '100%',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    marginTop: 6,
    fontSize: 15,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },

  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rowLabel: { fontSize: 15, fontWeight: '600' },

  saveBtn: {
    paddingVertical: 12,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },

  saveBtnText: { color: '#fff', fontWeight: '700' },

  logout: {
    paddingVertical: 12,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },

  logoutText: { color: '#fff', fontWeight: '700' },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  actionBtn: {
    flex: 1,
  },
  passRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 6,
  },
  flexCol: {
    flex: 1,
  },
});
