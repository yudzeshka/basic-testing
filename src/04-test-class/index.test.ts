jest.mock('lodash', () => ({
  random: jest.fn(),
}));

import { random } from 'lodash';
import {
  getBankAccount,
  InsufficientFundsError,
  SynchronizationFailedError,
  TransferFailedError,
} from '.';

const mockedRandom = random as jest.MockedFunction<typeof random>;

describe('BankAccount', () => {
  beforeEach(() => {
    mockedRandom.mockReset();
  });

  test('should create account with initial balance', () => {
    const account = getBankAccount(100);
    expect(account.getBalance()).toBe(100);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    const account = getBankAccount(100);
    expect(() => account.withdraw(101)).toThrow(InsufficientFundsError);
  });

  test('should throw error when transferring more than balance', () => {
    const account = getBankAccount(100);
    expect(() => account.transfer(101, getBankAccount(100))).toThrow(
      InsufficientFundsError,
    );
  });

  test('should throw error when transferring to the same account', () => {
    const account = getBankAccount(100);
    expect(() => account.transfer(101, account)).toThrow(TransferFailedError);
  });

  test('should deposit money', () => {
    const account = getBankAccount(100);
    expect(account.deposit(100).getBalance()).toBe(200);
  });

  test('should withdraw money', () => {
    const account = getBankAccount(100);
    expect(account.withdraw(100).getBalance()).toBe(0);
  });

  test('should transfer money', () => {
    const account = getBankAccount(100);
    expect(account.transfer(100, getBankAccount(100)).getBalance()).toBe(0);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    const account = getBankAccount(100);
    mockedRandom.mockReturnValueOnce(100).mockReturnValueOnce(1);
    await expect(account.fetchBalance()).resolves.toBe(100);
  });
  test('should set new balance if fetchBalance returned number', async () => {
    const account = getBankAccount(100);
    const fetchSpy = jest.spyOn(account, 'fetchBalance').mockResolvedValue(250);
    await account.synchronizeBalance();
    expect(account.getBalance()).toBe(250);
    fetchSpy.mockRestore();
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    const account = getBankAccount(100);
    const fetchSpy = jest
      .spyOn(account, 'fetchBalance')
      .mockResolvedValue(null);
    await expect(account.synchronizeBalance()).rejects.toThrow(
      SynchronizationFailedError,
    );
    fetchSpy.mockRestore();
  });
});
