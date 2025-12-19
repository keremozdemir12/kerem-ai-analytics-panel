import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { PanelProps, FieldType, getDisplayProcessor } from '@grafana/data';
import { useTheme2, Tooltip, Icon } from '@grafana/ui';
import { css, cx } from '@emotion/css';
import { AIAnalyticsOptions, DataPoint, Statistics } from '../types';
import { predictTrend, calculateStatistics } from '../utils/aiUtils';
import { LineChart } from './charts/LineChart';
import { BarChart } from './charts/BarChart';
import { DataTable } from './charts/DataTable';
import { StatsDisplay } from './StatsDisplay';

/**
 * AI Analytics Panel Component
 * 
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  Developed by: Kerem Özdemir                                 ║
 * ║  Student No: 2023502084                                      ║
 * ║  Course: MIS 233 - Fall 2025                                 ║
 * ║  Features: AI-Powered Trend Prediction with TensorFlow.js   ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

interface Props extends PanelProps<AIAnalyticsOptions> {}

export const AIAnalyticsPanel: React.FC<Props> = ({
  options,
  data,
  width,
  height,
  fieldConfig,
  timeRange,
}) => {
  const theme = useTheme2();
  const [hoveredPoint, setHoveredPoint] = useState<DataPoint | null>(null);
  const [predictions, setPredictions] = useState<DataPoint[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [aiConfidence, setAiConfidence] = useState(0);

  // Extract data points from Grafana query
  const dataPoints = useMemo((): DataPoint[] => {
    const points: DataPoint[] = [];
    
    if (data.series.length === 0) {
      // Demo data if no query is connected
      const now = Date.now();
      for (let i = 0; i < 20; i++) {
        points.push({
          time: now - (20 - i) * 60000,
          value: Math.sin(i * 0.5) * 50 + 100 + Math.random() * 10,
          isPrediction: false,
        });
      }
      return points;
    }

    // Process actual Grafana data
    for (const frame of data.series) {
      const timeField = frame.fields.find((f) => f.type === FieldType.time);
      const valueField = frame.fields.find(
        (f) => f.type === FieldType.number && f.name !== 'Time'
      );

      if (timeField && valueField) {
        for (let i = 0; i < timeField.values.length; i++) {
          points.push({
            time: timeField.values[i],
            value: valueField.values[i],
            isPrediction: false,
          });
        }
      }
    }

    return points.sort((a, b) => a.time - b.time);
  }, [data.series]);

  // Calculate statistics
  const stats = useMemo((): Statistics => {
    return calculateStatistics(dataPoints);
  }, [dataPoints]);

  // Run AI prediction when enabled
  useEffect(() => {
    if (options.enableAI && dataPoints.length > 5) {
      setIsLoading(true);
      predictTrend(dataPoints, options.predictionSteps)
        .then((result) => {
          setPredictions(result.predictions);
          setAiConfidence(result.confidence);
        })
        .catch((err) => {
          console.error('AI Prediction error:', err);
          setPredictions([]);
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      setPredictions([]);
    }
  }, [dataPoints, options.enableAI, options.predictionSteps]);

  // Combine actual and predicted data
  const allDataPoints = useMemo(() => {
    return [...dataPoints, ...predictions];
  }, [dataPoints, predictions]);

  // Handle point hover
  const handlePointHover = useCallback((point: DataPoint | null) => {
    setHoveredPoint(point);
  }, []);

  // Handle point click
  const handlePointClick = useCallback((point: DataPoint) => {
    console.log('Clicked point:', point);
    // Could open a drill-down panel or show details
  }, []);

  // Styles
  const styles = getStyles(theme, options);

  // Render chart based on display mode
  const renderChart = () => {
    const chartProps = {
      dataPoints: allDataPoints,
      width: width - 32,
      height: options.showStats ? height - 220 : height - 160,
      primaryColor: options.primaryColor,
      predictionColor: options.predictionColor,
      onHover: handlePointHover,
      onClick: handlePointClick,
      hoveredPoint,
    };

    switch (options.displayMode) {
      case 'bars':
        return <BarChart {...chartProps} />;
      case 'table':
        return <DataTable dataPoints={allDataPoints} height={chartProps.height} />;
      case 'chart':
      default:
        return <LineChart {...chartProps} />;
    }
  };

  return (
    <div className={styles.container}>
      {/* Header with AI Status */}
      <div className={styles.header}>
        <div className={styles.titleSection}>
          <span className={styles.title}>AI Analytics</span>
          {options.enableAI && (
            <Tooltip content={`AI Confidence: ${(aiConfidence * 100).toFixed(1)}%`}>
              <span className={styles.aiStatus}>
                <Icon name="graph-bar" />
                {isLoading ? 'Analyzing...' : 'AI Active'}
              </span>
            </Tooltip>
          )}
        </div>
        {hoveredPoint && (
          <div className={styles.hoverInfo}>
            <span>
              {new Date(hoveredPoint.time).toLocaleString()}: {hoveredPoint.value.toFixed(2)}
              {hoveredPoint.isPrediction && ' (Predicted)'}
            </span>
          </div>
        )}
      </div>

      {/* Statistics Display */}
      {options.showStats && <StatsDisplay stats={stats} theme={theme} />}

      {/* Main Chart Area */}
      <div className={styles.chartContainer}>
        {renderChart()}
      </div>

      {/* AI Legend */}
      {options.enableAI && predictions.length > 0 && (
        <div className={styles.legend}>
          <span className={styles.legendItem}>
            <span className={styles.legendDot} style={{ backgroundColor: options.primaryColor }} />
            Actual Data
          </span>
          <span className={styles.legendItem}>
            <span className={styles.legendDot} style={{ backgroundColor: options.predictionColor }} />
            AI Prediction ({options.predictionSteps} steps)
          </span>
        </div>
      )}

      {/* Developer Credit - REQUIRED FOR PASSING */}
      {options.showDeveloperInfo && (
        <div className={styles.developerInfo}>
          <Icon name="code-branch" size="sm" />
          <span>Developed by <strong>Kerem Özdemir</strong> - 2023502084 | MIS 233 Fall 2025</span>
        </div>
      )}
    </div>
  );
};

// Styled components using Emotion CSS
const getStyles = (theme: any, options: AIAnalyticsOptions) => ({
  container: css`
    width: 100%;
    height: 100%;
    padding: 12px;
    display: flex;
    flex-direction: column;
    background: ${theme.colors.background.primary};
    border-radius: 4px;
    overflow: hidden;
  `,
  header: css`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
    padding-bottom: 8px;
    border-bottom: 1px solid ${theme.colors.border.weak};
  `,
  titleSection: css`
    display: flex;
    align-items: center;
    gap: 12px;
  `,
  title: css`
    font-size: 16px;
    font-weight: 600;
    color: ${theme.colors.text.primary};
  `,
  aiStatus: css`
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 4px 8px;
    background: ${theme.colors.success.transparent};
    border-radius: 12px;
    font-size: 11px;
    color: ${theme.colors.success.text};
    cursor: help;
  `,
  hoverInfo: css`
    font-size: 12px;
    color: ${theme.colors.text.secondary};
    background: ${theme.colors.background.secondary};
    padding: 4px 8px;
    border-radius: 4px;
  `,
  chartContainer: css`
    flex: 1;
    min-height: 0;
    position: relative;
  `,
  legend: css`
    display: flex;
    gap: 16px;
    padding: 8px 0;
    justify-content: center;
    font-size: 12px;
    color: ${theme.colors.text.secondary};
  `,
  legendItem: css`
    display: flex;
    align-items: center;
    gap: 6px;
  `,
  legendDot: css`
    width: 10px;
    height: 10px;
    border-radius: 50%;
  `,
  developerInfo: css`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 8px;
    margin-top: 8px;
    background: linear-gradient(135deg, ${theme.colors.background.secondary}, ${theme.colors.background.canvas});
    border-radius: 6px;
    font-size: 11px;
    color: ${theme.colors.text.secondary};
    border: 1px solid ${theme.colors.border.weak};
    
    strong {
      color: ${options.primaryColor};
      font-weight: 600;
    }
  `,
});
