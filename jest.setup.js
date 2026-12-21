jest.mock('@react-native-async-storage/async-storage', () => require('@react-native-async-storage/async-storage/jest/async-storage-mock'));
jest.mock('react-native-purchases', () => ({
  __esModule: true,
  default: { configure: jest.fn(), setLogLevel: jest.fn(), getAppUserID: jest.fn(), getCustomerInfo: jest.fn(), getOfferings: jest.fn(), purchasePackage: jest.fn(), restorePurchases: jest.fn(), addCustomerInfoUpdateListener: jest.fn() },
  LOG_LEVEL: { WARN: 'WARN' },
  PACKAGE_TYPE: { WEEKLY: 'WEEKLY', SIX_MONTH: 'SIX_MONTH' },
}));
