import { describe, expect, it } from 'vitest';
import { demoOtpCode } from '../../src/modules/core/auth/otp.service.js';

const env = { APP_ENV: 'staging', DEMO_OTP_CODE: '246810', DEMO_OTP_EMAILS: 'neha@demo.test, Other@Demo.test' };

describe('demoOtpCode', () => {
  it('returns the demo code for listed emails, case-insensitive', () => {
    expect(demoOtpCode(env, 'email', 'neha@demo.test')).toBe('246810');
    expect(demoOtpCode(env, 'email', 'other@demo.test')).toBe('246810');
  });
  it('returns null for unlisted emails and non-email channels', () => {
    expect(demoOtpCode(env, 'email', 'someone@demo.test')).toBeNull();
    expect(demoOtpCode(env, 'sms', 'neha@demo.test')).toBeNull();
  });
  it('is disabled in prod or when unset or malformed', () => {
    expect(demoOtpCode({ ...env, APP_ENV: 'prod' }, 'email', 'neha@demo.test')).toBeNull();
    expect(demoOtpCode({ ...env, DEMO_OTP_CODE: undefined }, 'email', 'neha@demo.test')).toBeNull();
    expect(demoOtpCode({ ...env, DEMO_OTP_EMAILS: undefined }, 'email', 'neha@demo.test')).toBeNull();
    expect(demoOtpCode({ ...env, DEMO_OTP_CODE: '12ab' }, 'email', 'neha@demo.test')).toBeNull();
  });
});
