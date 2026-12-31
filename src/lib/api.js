export class ApiRequestError extends Error {
  constructor(message, { status = 0, code = 'REQUEST_ERROR', fieldErrors = null } = {}) {
    super(message);
    this.name = 'ApiRequestError';
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}

export async function generateMarketingKit(payload, { signal } = {}) {
  let response;
  try {
    response = await fetch('/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal,
    });
  } catch (error) {
    if (error?.name === 'AbortError') {
      throw error;
    }
    throw new ApiRequestError(
      'Unable to connect to the STUDIOFLOW API server. Make sure the backend is running and try again.',
      { code: 'NETWORK_ERROR' }
    );
  }

  let data = null;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    try {
      data = await response.json();
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    throw new ApiRequestError(
      data?.error || `Request failed with status ${response.status}. Please try again.`,
      {
        status: response.status,
        code: data?.code || 'API_ERROR',
        fieldErrors: data?.fieldErrors || null,
      }
    );
  }

  if (
    !data ||
    !Array.isArray(data.titles) ||
    typeof data.description !== 'string' ||
    !Array.isArray(data.hashtags) ||
    !Array.isArray(data.thumbnail) ||
    typeof data.creative_note !== 'string'
  ) {
    throw new ApiRequestError(
      'Received an unexpected response format from the server. Please try again.',
      { status: 502, code: 'MALFORMED_RESPONSE' }
    );
  }

  return {
    kit: data,
    model: response.headers.get('X-Studioflow-Model') || '',
  };
}
