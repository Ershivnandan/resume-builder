import { AxiosError } from 'axios';

export class ServiceError extends Error {
  status?: number;
  data?: unknown;
  originalError: AxiosError;

  constructor(error: unknown) {
    super();
    this.name = 'ServiceError';

    if (error instanceof AxiosError) {
      this.originalError = error;
      this.message = error.response?.data?.message || error.message || 'An error occurred';
      this.status = error.response?.status;
      this.data = error.response?.data;
    } else if (error instanceof Error) {
      this.message = error.message;
      this.originalError = error as unknown as AxiosError;
    } else {
      this.message = 'An unknown error occurred';
      this.originalError = error as unknown as AxiosError;
    }
  }
}

