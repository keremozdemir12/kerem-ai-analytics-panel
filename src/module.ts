import { PanelPlugin } from '@grafana/data';
import { AIAnalyticsPanel } from './components/AIAnalyticsPanel';
import { AIAnalyticsOptions } from './types';

/**
 * AI Analytics Panel Plugin
 * Developed by Kerem Özdemir - Student No: 2023502084
 * MIS 233 Final Project - Fall 2025
 * 
 * Features:
 * - Real-time data visualization
 * - AI-powered trend prediction using TensorFlow.js
 * - Interactive hover and click events
 * - Customizable panel options
 */
export const plugin = new PanelPlugin<AIAnalyticsOptions>(AIAnalyticsPanel)
  .setPanelOptions((builder) => {
    return builder
      // Display Mode Selection
      .addSelect({
        path: 'displayMode',
        name: 'Display Mode',
        description: 'Choose how to visualize the data',
        defaultValue: 'chart',
        settings: {
          options: [
            { value: 'chart', label: 'Line Chart' },
            { value: 'bars', label: 'Bar Chart' },
            { value: 'table', label: 'Data Table' },
          ],
        },
      })
      // Enable AI Prediction
      .addBooleanSwitch({
        path: 'enableAI',
        name: 'Enable AI Prediction',
        description: 'Use TensorFlow.js to predict future trends',
        defaultValue: true,
      })
      // Prediction Steps
      .addSliderInput({
        path: 'predictionSteps',
        name: 'Prediction Steps',
        description: 'Number of future data points to predict',
        defaultValue: 5,
        settings: {
          min: 1,
          max: 20,
          step: 1,
        },
        showIf: (config) => config.enableAI,
      })
      // Primary Color
      .addColorPicker({
        path: 'primaryColor',
        name: 'Primary Color',
        description: 'Main color for data visualization',
        defaultValue: '#3B82F6',
      })
      // Prediction Color
      .addColorPicker({
        path: 'predictionColor',
        name: 'Prediction Color',
        description: 'Color for AI predicted data points',
        defaultValue: '#10B981',
        showIf: (config) => config.enableAI,
      })
      // Show Statistics
      .addBooleanSwitch({
        path: 'showStats',
        name: 'Show Statistics',
        description: 'Display min, max, average statistics',
        defaultValue: true,
      })
      // Show Developer Info
      .addBooleanSwitch({
        path: 'showDeveloperInfo',
        name: 'Show Developer Info',
        description: 'Display developer credit',
        defaultValue: true,
      });
  });
