import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { sizes } from '../../theme/typography';
import { Button } from '../../components/ui/Button';
import { authService } from '../../services/auth.service';
import { useAuthStore } from '../../stores/auth.store';

export default function VerifyOtpScreen() {
  const { phone } = useLocalSearchParams<{ phone: string }>();
  const { setAuth } = useAuthStore();

  const [otp, setOtp] = useState(['', '', '', '']);
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  const handleOtpChange = (value: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const otpString = otp.join('');
    if (otpString.length !== 4) {
      Alert.alert('Invalid OTP', 'Please enter the 4-digit OTP');
      return;
    }

    setLoading(true);
    try {
      const response = await authService.verifyOtp({
        phoneNumber: phone ?? '',
        otp: otpString,
      });

      await setAuth(
        {
          id: response.user.id,
          name: response.user.name,
          phone: response.user.phone,
          role: response.user.role,
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        response.token
      );
    } catch {
      Alert.alert('Verification Failed', 'Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      await authService.sendOtp({ phoneNumber: phone ?? '' });
      Alert.alert('OTP Sent', 'A new OTP has been sent to your WhatsApp');
    } catch {
      Alert.alert('Error', 'Failed to resend OTP');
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
        <View style={styles.header}>
          <MaterialCommunityIcons
            name="message-text-lock"
            size={48}
            color={colors.iceBlue}
          />
          <Text style={styles.title}>Verify OTP</Text>
          <Text style={styles.subtitle}>
            Enter the 4-digit code sent to{'\n'}+91 {phone}
          </Text>
        </View>

        <View style={styles.otpRow}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => { inputRefs.current[index] = ref; }}
              style={[styles.otpInput, digit ? styles.otpFilled : null]}
              value={digit}
              onChangeText={(value) =>
                handleOtpChange(value.replace(/[^0-9]/g, '').slice(0, 1), index)
              }
              onKeyPress={({ nativeEvent }) =>
                handleKeyPress(nativeEvent.key, index)
              }
              keyboardType="number-pad"
              maxLength={1}
              textAlign="center"
              autoFocus={index === 0}
            />
          ))}
        </View>

        <Button
          title="Verify"
          onPress={handleVerify}
          loading={loading}
          disabled={otp.some((d) => !d)}
          fullWidth
          size="lg"
          variant="secondary"
          style={styles.verifyBtn}
        />

        <Button
          title="Resend OTP"
          onPress={handleResend}
          variant="ghost"
          fullWidth
          textStyle={{ color: colors.lightFrost }}
          style={styles.resendBtn}
        />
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
  header: {
    alignItems: 'center',
    marginBottom: spacing.xxxl,
  },
  title: {
    fontSize: sizes.xxl,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: spacing.lg,
  },
  subtitle: {
    fontSize: sizes.md,
    color: colors.lightFrost,
    textAlign: 'center',
    marginTop: spacing.sm,
    opacity: 0.8,
    lineHeight: 22,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
    marginBottom: spacing.xxl,
  },
  otpInput: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.md,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    color: '#FFFFFF',
    fontSize: sizes.xxl,
    fontWeight: '700',
  },
  otpFilled: {
    borderColor: colors.iceBlue,
    backgroundColor: 'rgba(66, 165, 245, 0.15)',
  },
  verifyBtn: {
    backgroundColor: colors.royalBlue,
  },
  resendBtn: {
    marginTop: spacing.lg,
  },
});
