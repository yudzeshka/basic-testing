import axios from 'axios';
import { throttledGetDataFromApi } from './index';

jest.mock('axios');
jest.mock('lodash', () => ({
  throttle: jest.fn((fn: (...args: unknown[]) => unknown) => fn),
}));

describe('throttledGetDataFromApi', () => {
  const axiosCreateMock = axios.create as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should create instance with provided base url', async () => {
    const getMock = jest.fn().mockResolvedValue({ data: {} });
    axiosCreateMock.mockReturnValue({ get: getMock });

    await throttledGetDataFromApi('/posts');

    expect(axiosCreateMock).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    const getMock = jest.fn().mockResolvedValue({ data: {} });
    axiosCreateMock.mockReturnValue({ get: getMock });

    const relativePath = '/todos/1';
    await throttledGetDataFromApi(relativePath);

    expect(getMock).toHaveBeenCalledWith(relativePath);
  });

  test('should return response data', async () => {
    const expectedData = { message: 'ok' };
    const getMock = jest.fn().mockResolvedValue({ data: expectedData });
    axiosCreateMock.mockReturnValue({ get: getMock });

    await expect(throttledGetDataFromApi('/users')).resolves.toEqual(
      expectedData,
    );
  });
});
