import {
  throwError,
  throwCustomError,
  resolveValue,
  MyAwesomeError,
  rejectCustomError,
} from './index';

describe('resolveValue', () => {
  test('should resolve provided value', async () => {
    const result = await resolveValue(1);
    expect(result).toBe(1);
  });
});

describe('throwError', () => {
  test('should throw error with provided message', () => {
    const error = () => throwError('This is a test error');
    expect(error).toThrow('This is a test error');
  });

  test('should throw error with default message if message is not provided', () => {
    const defaultError = () => throwError();
    expect(defaultError).toThrow('Oops!');
  });
});

describe('throwCustomError', () => {
  test('should throw custom error', () => {
    const customError = () => throwCustomError();
    expect(customError).toThrow(MyAwesomeError);
  });
});

describe('rejectCustomError', () => {
  test('should reject custom error', async () => {
    const customError = async () => await rejectCustomError();
    expect(customError).toThrow(MyAwesomeError);
  });
});
