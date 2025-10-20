interface RequestOptions extends RequestInit {
  timeout?: number;
}

class HttpClient {
  private static instance: HttpClient;
  private baseUrl: string;
  private defaultTimeout: number;

  private constructor(baseUrl: string, timeout: number) {
    this.baseUrl = baseUrl;
    this.defaultTimeout = timeout;
  }

  static getInstance(baseUrl: string, timeout: number): HttpClient {
    if (!HttpClient.instance) {
      HttpClient.instance = new HttpClient(baseUrl, timeout);
    }
    return HttpClient.instance;
  }

  private async fetchWithTimeout<T>(
    url: string,
    options: RequestOptions = {}
  ): Promise<T> {
    try {
      console.log('Making request to:', url);
      // Don't log headers with sensitive information in production
      const optionsForLogging = { ...options };
      if (optionsForLogging.headers) {
        optionsForLogging.headers = { ...optionsForLogging.headers };
        // Mask authorization header values
        if ('Authorization' in optionsForLogging.headers) {
          optionsForLogging.headers['Authorization'] = 'Bearer [MASKED]';
        }
      }
      console.log('Request options:', JSON.stringify(optionsForLogging, null, 2));

      const response = await fetch(url, {
        ...options,
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          ...options?.headers,
        },
      });

      console.log('Response status:', response.status);
      
      // Don't log all headers in production, just status
      if (response.status >= 400) {
        console.error('Response error status:', response.status);
      }

      const rawText = await response.text();
      
      // In production, consider conditionally logging based on environment
      // and be careful about logging potentially sensitive information
      if (rawText.length > 1000) {
        console.log('Raw response body (truncated):', rawText.substring(0, 1000) + '...');
      } else {
        console.log('Raw response body:', rawText);
      }

      try {
        const jsonData = JSON.parse(rawText) as T;
        console.log('Response parsed successfully');
        return jsonData;
      } catch (parseError) {
        console.error('JSON Parse Error:', parseError);
        console.error('Raw response that failed to parse:', rawText);
        throw new Error(`Failed to parse response as JSON. Status: ${response.status}`);
      }
    } catch (error) {
      console.error('Fetch Error:', error);
      throw error;
    }
  }

  async post<T>(endpoint: string, data: any, options: RequestOptions = {}): Promise<T> {
    try {
      const url = `${this.baseUrl}${endpoint}`;
      const requestOptions: RequestInit = {
        method: 'POST',
        headers: options.headers || {},
        ...options
      };

      if (data instanceof FormData) {
        requestOptions.body = data;
        if (requestOptions.headers && 'Content-Type' in requestOptions.headers) {
          delete requestOptions.headers['Content-Type'];
        }
      } else {
        requestOptions.body = JSON.stringify(data);
        // @ts-ignore
        if (!requestOptions.headers['Content-Type']) {
        // @ts-ignore
          requestOptions.headers['Content-Type'] = 'application/json';
        }
      }

      console.log('Making request to:', url);
      console.log('Request options:', JSON.stringify({
        headers: requestOptions.headers,
        method: requestOptions.method,
        body: data instanceof FormData ? 'FormData object (not shown)' : requestOptions.body
      }, null, 2));

      const response = await fetch(url, requestOptions);
      
      console.log('Response status:', response.status);
      
      if (response.status >= 400) {
        console.error('Response error status:', response.status);
      }

      const rawText = await response.text();
      
      if (rawText.length > 1000) {
        console.log('Raw response body (truncated):', rawText.substring(0, 1000) + '...');
      } else {
        console.log('Raw response body:', rawText);
      }

      try {
        const jsonData = JSON.parse(rawText) as T;
        console.log('Response parsed successfully');
        return jsonData;
      } catch (parseError) {
        console.error('JSON Parse Error:', parseError);
        console.error('Raw response that failed to parse:', rawText);
        
        if (response.ok && data instanceof FormData) {
          return {
            success: true,
            message: 'Operation completed successfully',
            data: null
          } as unknown as T;
        }
        
        throw new Error(`Failed to parse response as JSON. Status: ${response.status}`);
      }
    } catch (error) {
      console.error('Fetch Error:', error);
      throw error;
    }
  }

  async get<T>(endpoint: string, options?: RequestOptions): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    return this.fetchWithTimeout<T>(url, {
      ...options,
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });
  }

  async put<T>(endpoint: string, data?: any, options?: RequestOptions): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    return this.fetchWithTimeout<T>(url, {
      ...options,
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      body: JSON.stringify(data),
    });
  }

  async delete<T>(endpoint: string, options?: RequestOptions): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    return this.fetchWithTimeout<T>(url, {
      ...options,
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });
  }
}

export default HttpClient;