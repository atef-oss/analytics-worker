// types.ts
import { IConfig } from './config';

export type AnalyticsData = {
  id: string;
  timestamp: number;
  data: { [key: string]: any };
};

export type AnalyticsWorkerConfig = IConfig;

export type WorkerResult = {
  status: 'success' | 'error';
  message?: string;
  error?: Error;
};

export type WorkerInput = {
  data: AnalyticsData[];
  config: AnalyticsWorkerConfig;
};

export type WorkerOutput = {
  data: { [key: string]: any };
  result: WorkerResult;
};

export type Event = {
  data: AnalyticsData;
  config: AnalyticsWorkerConfig;
};

export type ErrorData = {
  error: Error;
  data: AnalyticsData;
  config: AnalyticsWorkerConfig;
};