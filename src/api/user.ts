import axios from 'axios';
import type { OnboardingState, UserProfile } from './types';

export async function fetchProfile(): Promise<UserProfile> {
  const res = await axios.get<UserProfile>('/api/users/me');
  return res.data;
}

export async function updateProfile(profile: Partial<UserProfile>): Promise<UserProfile> {
  const res = await axios.put<UserProfile>('/api/users/me', profile);
  return res.data;
}

export async function fetchOnboarding(): Promise<OnboardingState> {
  const res = await axios.get<OnboardingState>('/api/users/me/onboarding');
  return res.data;
}

export async function saveOnboarding(state: OnboardingState): Promise<OnboardingState> {
  const res = await axios.put<OnboardingState>('/api/users/me/onboarding', state);
  return res.data;
}
