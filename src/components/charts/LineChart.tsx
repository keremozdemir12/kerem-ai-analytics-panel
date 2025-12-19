import React, { useMemo, useRef, useEffect } from 'react';
import { css } from '@emotion/css';
import { DataPoint } from '../../types';

/**
 * LineChart Component
 * Developed by Kerem Özdemir - 2023502084
 * 
 * SVG-based line chart with hover interactivity
 */

interface LineChartProps {
  dataPoints: DataPoint[];
  width: number;
  height: number;
  primaryColor: string;
  predictionColor: string;
  onHover: (point: DataPoint | null) => void;
  onClick: (point: DataPoint) => void;
  hoveredPoint: DataPoint | null;
}

export const LineChart: React.FC<LineChartProps> = ({
  dataPoints,
  width,
  height,
  primaryColor,
  predictionColor,
  onHover,
  onClick,
  hoveredPoint,
}) => {
  const padding = { top: 20, right: 20, bottom: 30, left: 50 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  // Calculate scales
  const scales = useMemo(() => {
    if (dataPoints.length === 0) {
      return { xScale: () => 0, yScale: () => 0, minY: 0, maxY: 100 };
    }

    const times = dataPoints.map((p) => p.time);
    const values = dataPoints.map((p) => p.value);

    const minTime = Math.min(...times);
    const maxTime = Math.max(...times);
    const minY = Math.min(...values) * 0.9;
    const maxY = Math.max(...values) * 1.1;

    const xScale = (time: number) =>
      ((time - minTime) / (maxTime - minTime || 1)) * chartWidth;
    const yScale = (value: number) =>
      chartHeight - ((value - minY) / (maxY - minY || 1)) * chartHeight;

    return { xScale, yScale, minY, maxY };
  }, [dataPoints, chartWidth, chartHeight]);

  // Generate path for actual data
  const actualPath = useMemo(() => {
    const actual = dataPoints.filter((p) => !p.isPrediction);
    if (actual.length < 2) return '';

    return actual
      .map((p, i) => {
        const x = scales.xScale(p.time);
        const y = scales.yScale(p.value);
        return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
      })
      .join(' ');
  }, [dataPoints, scales]);

  // Generate path for predictions
  const predictionPath = useMemo(() => {
    const actual = dataPoints.filter((p) => !p.isPrediction);
    const predictions = dataPoints.filter((p) => p.isPrediction);

    if (predictions.length === 0 || actual.length === 0) return '';

    const lastActual = actual[actual.length - 1];
    const startX = scales.xScale(lastActual.time);
    const startY = scales.yScale(lastActual.value);

    let path = `M ${startX} ${startY}`;
    predictions.forEach((p) => {
      const x = scales.xScale(p.time);
      const y = scales.yScale(p.value);
      path += ` L ${x} ${y}`;
    });

    return path;
  }, [dataPoints, scales]);

  // Generate area fill for actual data
  const areaPath = useMemo(() => {
    const actual = dataPoints.filter((p) => !p.isPrediction);
    if (actual.length < 2) return '';

    let path = `M ${scales.xScale(actual[0].time)} ${chartHeight}`;
    actual.forEach((p) => {
      path += ` L ${scales.xScale(p.time)} ${scales.yScale(p.value)}`;
    });
    path += ` L ${scales.xScale(actual[actual.length - 1].time)} ${chartHeight} Z`;

    return path;
  }, [dataPoints, scales, chartHeight]);

  // Y-axis ticks
  const yTicks = useMemo(() => {
    const ticks = [];
    const range = scales.maxY - scales.minY;
    const step = range / 5;
    for (let i = 0; i <= 5; i++) {
      const value = scales.minY + step * i;
      ticks.push({
        value,
        y: scales.yScale(value),
      });
    }
    return ticks;
  }, [scales]);

  return (
    <svg width={width} height={height} className={styles.svg}>
      <defs>
        <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={primaryColor} stopOpacity="0.3" />
          <stop offset="100%" stopColor={primaryColor} stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="predictionGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={predictionColor} stopOpacity="0.2" />
          <stop offset="100%" stopColor={predictionColor} stopOpacity="0.05" />
        </linearGradient>
      </defs>

      <g transform={`translate(${padding.left}, ${padding.top})`}>
        {/* Grid lines */}
        {yTicks.map((tick, i) => (
          <g key={i}>
            <line
              x1={0}
              y1={tick.y}
              x2={chartWidth}
              y2={tick.y}
              stroke="#e0e0e0"
              strokeWidth={1}
              strokeDasharray="4,4"
            />
            <text
              x={-8}
              y={tick.y + 4}
              textAnchor="end"
              fontSize={10}
              fill="#666"
            >
              {tick.value.toFixed(1)}
            </text>
          </g>
        ))}

        {/* Area fill */}
        {areaPath && (
          <path d={areaPath} fill="url(#areaGradient)" />
        )}

        {/* Actual data line */}
        {actualPath && (
          <path
            d={actualPath}
            fill="none"
            stroke={primaryColor}
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Prediction line (dashed) */}
        {predictionPath && (
          <path
            d={predictionPath}
            fill="none"
            stroke={predictionColor}
            strokeWidth={2.5}
            strokeDasharray="6,4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Data points */}
        {dataPoints.map((point, i) => {
          const x = scales.xScale(point.time);
          const y = scales.yScale(point.value);
          const isHovered = hoveredPoint?.time === point.time;
          const color = point.isPrediction ? predictionColor : primaryColor;

          return (
            <g key={i}>
              <circle
                cx={x}
                cy={y}
                r={isHovered ? 8 : 4}
                fill={isHovered ? color : 'white'}
                stroke={color}
                strokeWidth={2}
                style={{ cursor: 'pointer', transition: 'r 0.2s ease' }}
                onMouseEnter={() => onHover(point)}
                onMouseLeave={() => onHover(null)}
                onClick={() => onClick(point)}
              />
              {isHovered && (
                <text
                  x={x}
                  y={y - 12}
                  textAnchor="middle"
                  fontSize={11}
                  fontWeight="600"
                  fill={color}
                >
                  {point.value.toFixed(2)}
                </text>
              )}
            </g>
          );
        })}

        {/* X-axis */}
        <line
          x1={0}
          y1={chartHeight}
          x2={chartWidth}
          y2={chartHeight}
          stroke="#ccc"
          strokeWidth={1}
        />
      </g>
    </svg>
  );
};

const styles = {
  svg: css`
    display: block;
  `,
};
