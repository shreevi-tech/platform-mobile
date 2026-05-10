import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { sizes } from '../../theme/typography';
import { Button } from '../../components/ui/Button';
import { authService } from '../../services/auth.service';

export default function LoginScreen() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async () => {
    if (phone.length !== 10) {
      Alert.alert('Invalid Number', 'Please enter a valid 10-digit phone number');
      return;
    }

    setLoading(true);
    try {
      await authService.sendOtp({ phoneNumber: phone });
      router.push({ pathname: '/(auth)/verify-otp', params: { phone } });
    } catch {
      Alert.alert('Error', 'Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={[colors.deepNavy, colors.midNavy, colors.deepNavy]}
      style={styles.gradient}
    >
      <StatusBar style="light" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <View style={styles.logoSection}>
          <View style={styles.logoIcon}>
            <MaterialCommunityIcons name="truck-fast" size={48} color={colors.iceBlue} />
          </View>
          <Text style={styles.appName}>TRANSPORTO</Text>
          <Text style={styles.companyName}>G K Enterprise</Text>
          <Text style={styles.tagline}>Cold Chain Fleet Management</Text>
        </View>

        <View style={styles.formSection}>
          <Text style={styles.title}>Login</Text>
          <Text style={styles.subtitle}>Enter your phone number to continue</Text>

          <View style={styles.phoneRow}>
            <View style={styles.prefix}>
              <Text style={styles.prefixText}>+91</Text>
            </View>
            <TextInput
              style={styles.phoneInput}
              value={phone}
              onChangeText={(text) => setPhone(text.replace(/[^0-9]/g, '').slice(0, 10))}
              placeholder="9967791737"
              placeholderTextColor={colors.textMuted}
              keyboardType="phone-pad"
              maxLength={10}
              autoFocus
            />
          </View>

          <Button
            title="Send OTP"
            onPress={handleSendOtp}
            loading={loading}
            disabled={phone.length !== 10}
            fullWidth
            size="lg"
            variant="secondary"
            style={styles.sendBtn}
          />
        </View>

        <Text style={styles.footer}>
          OTP will be sent via WhatsApp
        </Text>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: spacing.xxxl,
  },
  logoIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(66, 165, 245, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  appName: {
    fontSize: sizes.hero,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 4,
  },
  companyName: {
    fontSize: sizes.lg,
    color: colors.iceBlue,
    marginTop: spacing.xs,
    fontWeight: '600',
  },
  tagline: {
    fontSize: sizes.sm,
    color: colors.lightFrost,
    marginTop: spacing.xs,
    opacity: 0.7,
  },
  formSection: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  title: {
    fontSize: sizes.xxl,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: sizes.md,
    color: colors.lightFrost,
    marginBottom: spacing.xl,
    opacity: 0.8,
  },
  phoneRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  prefix: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  prefixText: {
    color: '#FFFFFF',
    fontSize: sizes.lg,
    fontWeight: '600',
  },
  phoneInput: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    color: '#FFFFFF',
    fontSize: sizes.xl,
    fontWeight: '600',
    letterSpacing: 2,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  sendBtn: {
    backgroundColor: colors.royalBlue,
  },
  footer: {
    textAlign: 'center',
    color: colors.lightFrost,
    fontSize: sizes.sm,
    marginTop: spacing.xl,
    opacity: 0.6,
  },
});
