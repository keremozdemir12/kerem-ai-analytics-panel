/**
 * Type Definitions for AI Analytics Panel
 * Developed by Kerem Özdemir - 2023502084
 */

export interface AIAnalyticsOptions {
  displayMode: 'chart' | 'bars' | 'table';
  enableAI: boolean;
  predictionSteps: number;
  primaryColor: string;
  predictionColor: string;
  showStats: boolean;
  showDeveloperInfo: boolean;
}

export interface DataPoint {
  time: number;
  value: number;
  isPrediction?: boolean;
}

export interface Statistics {
  min: number;
  max: number;
  avg: number;
  sum: number;
  count: number;
  trend: 'up' | 'down' | 'stable';
}

export interface PredictionResult {
  predictions: DataPoint[];
  confidence: number;
  model: string;
}

export const defaults: AIAnalyticsOptions = {
  displayMode: 'chart',
  enableAI: true,
  predictionSteps: 5,
  primaryColor: '#3B82F6',
  predictionColor: '#10B981',
  showStats: true,
  showDeveloperInfo: true,
};
