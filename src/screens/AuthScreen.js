import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { fonts } from '../theme/typography';
import spacing, { radius } from '../theme/spacing';
import { useAuth } from '../context/AuthContext';
import { useGoogleSignIn } from '../api/googleAuth';

// Landing screen when passed `onGuest`; checkout gate when passed `onClose`.
export default function AuthScreen({ onGuest, onClose, reason, onSuccess }) {
  const [mode, setMode] = useState('signup'); // 'signup' | 'signin'
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  const { signIn, signUp, signInWithToken } = useAuth();
  const isSignUp = mode === 'signup';

  const { promptGoogle, googleReady } = useGoogleSignIn({
    onToken: async (accessToken) => {
      try {
        await signInWithToken(accessToken);
        onSuccess?.();
      } catch (e) {
        setError(e.message);
      } finally {
        setBusy(false);
      }
    },
    onError: (msg) => {
      setError(msg);
      setBusy(false);
    },
  });

  const switchMode = () => {
    setMode(isSignUp ? 'signin' : 'signup');
    setError(null);
  };

  const submit = async () => {
    setError(null);
    if (phone.trim().length < 6) {
      setError('Enter a valid phone number');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setBusy(true);
    try {
      const creds = { phone: phone.trim(), password };
      if (isSignUp) {
        await signUp({ ...creds, name: name.trim() || null });
      } else {
        await signIn(creds);
      }
      onSuccess?.();
    } catch (e) {
      // 409 = phone already registered. Flip to sign-in instead of dead-ending.
      if (e.status === 409) {
        setMode('signin');
        setError('That number already has an account. Sign in instead.');
      } else {
        setError(e.message);
      }
    } finally {
      setBusy(false);
    }
  };

  const startGoogle = () => {
    setError(null);
    setBusy(true);
    promptGoogle();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {onClose && (
          <TouchableOpacity style={styles.closeBtn} onPress={onClose} disabled={busy}>
            <Ionicons name="close" size={22} color={colors.neutral} />
          </TouchableOpacity>
        )}

        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.logo}>🧺</Text>
            <Text style={styles.brand}>BAZAAR</Text>
            <Text style={styles.tagline}>
              Your world of <Text style={styles.taglineAccent}>flavors</Text>, delivered.
            </Text>
          </View>

          <View style={styles.form}>
            <Text style={styles.formTitle}>
              {reason || (isSignUp ? 'Create your account' : 'Welcome back')}
            </Text>

            {isSignUp && (
              <View style={styles.field}>
                <Text style={styles.label}>NAME</Text>
                <TextInput
                  style={styles.input}
                  value={name}
                  onChangeText={setName}
                  placeholder="Your name"
                  placeholderTextColor={colors.neutralFaint}
                  autoCapitalize="words"
                  editable={!busy}
                />
              </View>
            )}

            <View style={styles.field}>
              <Text style={styles.label}>PHONE</Text>
              <TextInput
                style={styles.input}
                value={phone}
                onChangeText={setPhone}
                placeholder="+263 77 123 4567"
                placeholderTextColor={colors.neutralFaint}
                keyboardType="phone-pad"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!busy}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>PASSWORD</Text>
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                placeholder="At least 6 characters"
                placeholderTextColor={colors.neutralFaint}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                editable={!busy}
                onSubmitEditing={submit}
                returnKeyType="go"
              />
            </View>

            {error && (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            )}

            <TouchableOpacity
              style={[styles.submitBtn, busy && styles.submitBtnBusy]}
              onPress={submit}
              disabled={busy}
              activeOpacity={0.85}
            >
              {busy ? (
                <ActivityIndicator color={colors.white} />
              ) : (
                <Text style={styles.submitText}>
                  {isSignUp ? 'Create account' : 'Sign in'}
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity onPress={switchMode} disabled={busy} style={styles.switchBtn}>
              <Text style={styles.switchText}>
                {isSignUp ? 'Already have an account? ' : 'New to Bazaar? '}
                <Text style={styles.switchAccent}>
                  {isSignUp ? 'Sign in' : 'Create one'}
                </Text>
              </Text>
            </TouchableOpacity>

            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>OR</Text>
              <View style={styles.dividerLine} />
            </View>

            <TouchableOpacity
              style={styles.googleBtn}
              onPress={startGoogle}
              disabled={busy || !googleReady}
              activeOpacity={0.85}
            >
              <Ionicons name="logo-google" size={18} color={colors.neutral} />
              <Text style={styles.googleText}>Continue with Google</Text>
            </TouchableOpacity>

            {onGuest && (
              <>
                <TouchableOpacity
                  style={styles.guestBtn}
                  onPress={onGuest}
                  disabled={busy}
                  activeOpacity={0.7}
                >
                  <Text style={styles.guestText}>Browse as guest</Text>
                </TouchableOpacity>
                <Text style={styles.guestHint}>
                  You'll need an account to place an order
                </Text>
              </>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  scroll: { flexGrow: 1, justifyContent: 'center', padding: spacing.xl },

  closeBtn: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.lg,
    zIndex: 10,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },

  header: { alignItems: 'center', marginBottom: spacing.xxl },
  logo: { fontSize: 46 },
  brand: {
    color: colors.primary,
    fontFamily: fonts.headline,
    fontSize: 14,
    letterSpacing: 4,
    marginTop: spacing.sm,
  },
  tagline: {
    color: colors.neutral,
    fontFamily: fonts.headline,
    fontSize: 21,
    marginTop: spacing.md,
    textAlign: 'center',
  },
  taglineAccent: { color: colors.primary },

  form: { gap: spacing.md },
  formTitle: {
    color: colors.neutral,
    fontFamily: fonts.headlineSemi,
    fontSize: 16,
    marginBottom: spacing.xs,
  },
  field: { gap: spacing.xs },
  label: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 10,
    letterSpacing: 1,
    color: colors.neutralSoft,
  },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: 13,
    color: colors.neutral,
    fontFamily: fonts.body,
    fontSize: 15,
    borderWidth: 1,
    borderColor: colors.border,
  },

  errorBox: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.sm,
    padding: 11,
    borderLeftWidth: 3,
    borderLeftColor: colors.danger,
  },
  errorText: { color: colors.danger, fontFamily: fonts.bodySemiBold, fontSize: 13 },

  submitBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  submitBtnBusy: { opacity: 0.7 },
  submitText: {
    color: colors.white,
    fontFamily: fonts.bodySemiBold,
    fontSize: 15,
    letterSpacing: 0.3,
  },

  switchBtn: { alignItems: 'center', paddingVertical: spacing.sm },
  switchText: { color: colors.neutralSoft, fontFamily: fonts.body, fontSize: 13 },
  switchAccent: { color: colors.primary, fontFamily: fonts.bodySemiBold },

  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginTop: spacing.xs },
  dividerLine: { flex: 1, height: 1, backgroundColor: colors.border },
  dividerText: {
    color: colors.neutralFaint,
    fontFamily: fonts.bodySemiBold,
    fontSize: 11,
    letterSpacing: 1,
  },

  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  googleText: { color: colors.neutral, fontFamily: fonts.bodySemiBold, fontSize: 14 },

  guestBtn: {
    borderRadius: radius.md,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  guestText: { color: colors.neutral, fontFamily: fonts.bodySemiBold, fontSize: 14 },
  guestHint: {
    color: colors.neutralSoft,
    fontFamily: fonts.body,
    fontSize: 11,
    textAlign: 'center',
    marginTop: -2,
  },
});
