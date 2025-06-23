// hooks/useRequest.js
import { useEffect, useState, useCallback } from 'react';
import { apiClient } from '@/utils';

export const useRequest = ({
  url,
  method = 'get',
  body = null,
  params = {},
  headers = {},
  auto = true, // auto-trigger on mount
}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(auto);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async (override = {}) => {
    setLoading(true);
    setError(null);

    try {
      const config = {
        params: override.params || params,
        headers: override.headers || headers,
      };

      let response;
      switch ((override.method || method).toLowerCase()) {
        case 'get':
          response = await apiClient.get(url, config);
          break;
        case 'post':
          response = await apiClient.post(url, override.body ?? body, config);
          break;
        case 'put':
          response = await apiClient.put(url, override.body ?? body, config);
          break;
        case 'delete':
          response = await apiClient.delete(url, config);
          break;
        default:
          throw new Error(`Unsupported method: ${method}`);
      }

      setData(response);
      return response;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [url, method, body, params, headers]);

  useEffect(() => {
    if (auto) fetchData();
  }, [fetchData, auto]);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
  };
};
