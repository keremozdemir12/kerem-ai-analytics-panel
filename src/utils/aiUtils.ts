/**
 * AI Utilities - TensorFlow.js Integration
 * Developed by Kerem Özdemir - 2023502084
 * 
 * This module provides AI-powered trend prediction using TensorFlow.js
 * It uses a simple linear regression model to predict future data points
 */

import * as tf from '@tensorflow/tfjs';
import { DataPoint, Statistics, PredictionResult } from '../types';

/**
 * Calculate statistics from data points
 */
export function calculateStatistics(dataPoints: DataPoint[]): Statistics {
  if (dataPoints.length === 0) {
    return {
      min: 0,
      max: 0,
      avg: 0,
      sum: 0,
      count: 0,
      trend: 'stable',
    };
  }

  const values = dataPoints.filter(p => !p.isPrediction).map((p) => p.value);
  const sum = values.reduce((a, b) => a + b, 0);
  const avg = sum / values.length;
  const min = Math.min(...values);
  const max = Math.max(...values);

  // Determine trend based on first and last quarter averages
  const quarterLength = Math.floor(values.length / 4);
  if (quarterLength > 0) {
    const firstQuarter = values.slice(0, quarterLength);
    const lastQuarter = values.slice(-quarterLength);
    const firstAvg = firstQuarter.reduce((a, b) => a + b, 0) / firstQuarter.length;
    const lastAvg = lastQuarter.reduce((a, b) => a + b, 0) / lastQuarter.length;
    const diff = lastAvg - firstAvg;
    const threshold = avg * 0.05; // 5% threshold

    return {
      min,
      max,
      avg,
      sum,
      count: values.length,
      trend: diff > threshold ? 'up' : diff < -threshold ? 'down' : 'stable',
    };
  }

  return { min, max, avg, sum, count: values.length, trend: 'stable' };
}

/**
 * Normalize data for neural network training
 */
function normalizeData(data: number[]): { normalized: number[]; min: number; max: number } {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const normalized = data.map((v) => (v - min) / range);
  return { normalized, min, max };
}

/**
 * Denormalize predicted values back to original scale
 */
function denormalize(value: number, min: number, max: number): number {
  return value * (max - min) + min;
}

/**
 * AI-powered trend prediction using TensorFlow.js
 * Uses linear regression for simple but effective predictions
 */
export async function predictTrend(
  dataPoints: DataPoint[],
  steps: number
): Promise<PredictionResult> {
  // Filter out existing predictions
  const actualData = dataPoints.filter((p) => !p.isPrediction);
  
  if (actualData.length < 5) {
    return {
      predictions: [],
      confidence: 0,
      model: 'insufficient_data',
    };
  }

  try {
    // Extract values and normalize
    const values = actualData.map((p) => p.value);
    const { normalized, min, max } = normalizeData(values);

    // Create training data: use previous values to predict next
    const windowSize = Math.min(5, Math.floor(actualData.length / 2));
    const xs: number[][] = [];
    const ys: number[] = [];

    for (let i = windowSize; i < normalized.length; i++) {
      xs.push(normalized.slice(i - windowSize, i));
      ys.push(normalized[i]);
    }

    if (xs.length < 3) {
      // Fall back to simple linear extrapolation
      return simpleLinearPrediction(actualData, steps);
    }

    // Create tensors
    const xTensor = tf.tensor2d(xs);
    const yTensor = tf.tensor1d(ys);

    // Build a simple model
    const model = tf.sequential();
    model.add(
      tf.layers.dense({
        units: 16,
        activation: 'relu',
        inputShape: [windowSize],
      })
    );
    model.add(tf.layers.dense({ units: 8, activation: 'relu' }));
    model.add(tf.layers.dense({ units: 1 }));

    model.compile({
      optimizer: tf.train.adam(0.01),
      loss: 'meanSquaredError',
    });

    // Train the model (quick training for real-time use)
    await model.fit(xTensor, yTensor, {
      epochs: 50,
      verbose: 0,
      validationSplit: 0.2,
    });

    // Generate predictions
    const predictions: DataPoint[] = [];
    let currentWindow = normalized.slice(-windowSize);
    const lastTime = actualData[actualData.length - 1].time;
    const timeStep = actualData.length > 1
      ? (actualData[actualData.length - 1].time - actualData[0].time) / (actualData.length - 1)
      : 60000;

    for (let i = 0; i < steps; i++) {
      const inputTensor = tf.tensor2d([currentWindow]);
      const prediction = model.predict(inputTensor) as tf.Tensor;
      const predictedNormalized = (await prediction.data())[0];
      const predictedValue = denormalize(predictedNormalized, min, max);

      predictions.push({
        time: lastTime + (i + 1) * timeStep,
        value: Math.max(0, predictedValue), // Ensure non-negative
        isPrediction: true,
      });

      // Update window for next prediction
      currentWindow = [...currentWindow.slice(1), predictedNormalized];

      // Cleanup tensors
      inputTensor.dispose();
      prediction.dispose();
    }

    // Cleanup
    xTensor.dispose();
    yTensor.dispose();
    model.dispose();

    // Calculate confidence based on data quality
    const confidence = Math.min(0.95, 0.5 + (actualData.length / 100) * 0.3);

    return {
      predictions,
      confidence,
      model: 'tensorflow_neural_network',
    };
  } catch (error) {
    console.error('TensorFlow prediction error:', error);
    return simpleLinearPrediction(actualData, steps);
  }
}

/**
 * Fallback: Simple linear regression prediction
 */
function simpleLinearPrediction(
  dataPoints: DataPoint[],
  steps: number
): PredictionResult {
  const n = dataPoints.length;
  const values = dataPoints.map((p) => p.value);

  // Calculate linear regression coefficients
  let sumX = 0,
    sumY = 0,
    sumXY = 0,
    sumX2 = 0;

  for (let i = 0; i < n; i++) {
    sumX += i;
    sumY += values[i];
    sumXY += i * values[i];
    sumX2 += i * i;
  }

  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;

  const lastTime = dataPoints[n - 1].time;
  const timeStep =
    n > 1 ? (dataPoints[n - 1].time - dataPoints[0].time) / (n - 1) : 60000;

  const predictions: DataPoint[] = [];
  for (let i = 0; i < steps; i++) {
    const predictedValue = slope * (n + i) + intercept;
    predictions.push({
      time: lastTime + (i + 1) * timeStep,
      value: Math.max(0, predictedValue),
      isPrediction: true,
    });
  }

  return {
    predictions,
    confidence: 0.6,
    model: 'linear_regression',
  };
}

/**
 * Detect anomalies in data (bonus feature)
 */
export function detectAnomalies(dataPoints: DataPoint[]): DataPoint[] {
  if (dataPoints.length < 10) return [];

  const values = dataPoints.map((p) => p.value);
  const stats = calculateStatistics(dataPoints);
  const stdDev = Math.sqrt(
    values.reduce((sum, v) => sum + Math.pow(v - stats.avg, 2), 0) / values.length
  );

  const threshold = 2 * stdDev;
  return dataPoints.filter((p) => Math.abs(p.value - stats.avg) > threshold);
}
