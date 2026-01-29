/**
 * Test user credentials and configurations
 */

import { UserCredentials, TestUser, UserType } from '../types';
import { SAUCE_DEMO_PASSWORD } from './test-data';

/**
 * User credentials for testing
 */
export const USER_CREDENTIALS: Record<UserType, UserCredentials> = {
  [UserType.STANDARD]: {
    username: 'standard_user',
    password: SAUCE_DEMO_PASSWORD,
  },
  [UserType.LOCKED]: {
    username: 'locked_out_user',
    password: SAUCE_DEMO_PASSWORD,
  },
  [UserType.PROBLEM]: {
    username: 'problem_user',
    password: SAUCE_DEMO_PASSWORD,
  },
  [UserType.PERFORMANCE]: {
    username: 'performance_glitch_user',
    password: SAUCE_DEMO_PASSWORD,
  },
};

/**
 * Test user configurations with descriptions
 */
export const TEST_USERS: TestUser[] = [
  {
    type: UserType.STANDARD,
    credentials: USER_CREDENTIALS[UserType.STANDARD],
    description: 'Standard user with full access to all features',
  },
  {
    type: UserType.LOCKED,
    credentials: USER_CREDENTIALS[UserType.LOCKED],
    description: 'Locked out user - cannot login successfully',
  },
  {
    type: UserType.PROBLEM,
    credentials: USER_CREDENTIALS[UserType.PROBLEM],
    description: 'Problem user - has image display issues',
  },
  {
    type: UserType.PERFORMANCE,
    credentials: USER_CREDENTIALS[UserType.PERFORMANCE],
    description: 'Performance glitch user - experiences delays',
  },
];

/**
 * Invalid user credentials for negative testing
 */
export const INVALID_USERS = {
  EMPTY_FIELDS: {
    username: '',
    password: '',
  },
  WRONG_USERNAME: {
    username: 'invalid_user',
    password: SAUCE_DEMO_PASSWORD,
  },
  WRONG_PASSWORD: {
    username: 'standard_user',
    password: 'wrong_password',
  },
  EMPTY_USERNAME: {
    username: '',
    password: SAUCE_DEMO_PASSWORD,
  },
  EMPTY_PASSWORD: {
    username: 'standard_user',
    password: '',
  },
};

/**
 * Get user credentials by type
 */
export function getUserCredentials(userType: UserType): UserCredentials {
  return USER_CREDENTIALS[userType];
}

/**
 * Get standard user credentials (most commonly used)
 * Can be overridden via environment variables SAUCE_USERNAME and SAUCE_PASSWORD
 */
export function getStandardUserCredentials(): UserCredentials {
  return {
    username: process.env.SAUCE_USERNAME || USER_CREDENTIALS[UserType.STANDARD].username,
    password: process.env.SAUCE_PASSWORD || USER_CREDENTIALS[UserType.STANDARD].password,
  };
}
