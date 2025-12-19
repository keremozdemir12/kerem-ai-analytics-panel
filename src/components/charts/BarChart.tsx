import React, { useMemo } from 'react';
import { css } from '@emotion/css';
import { DataPoint } from '../../types';

/**
 * BarChart Component
 * Developed by Kerem Özdemir - 2023502084
 */

interface BarChartProps {
  dataPoints: DataPoint[];
  width: number;
  height: number;
  primaryColor: string;
  predictionColor: string;
  onHover: (point: DataPoint | null) => void;
  onClick: (point: DataPoint) => void;
  hoveredPoint: DataPoint | null;
}

export const BarChart: React.FC<BarChartProps> = ({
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

  const { bars, yTicks } = useMemo(() => {
    if (dataPoints.length === 0) {
      return { bars: [], yTicks: [] };
    }

    const values = dataPoints.map((p) => p.value);
    const minY = 0;
    const maxY = Math.max(...values) * 1.1;

    const barWidth = Math.max(4, (chartWidth / dataPoints.length) * 0.7);
    const gap = (chartWidth - barWidth * dataPoints.length) / (dataPoints.length + 1);

    const bars = dataPoints.map((point, i) => {
      const barHeight = ((point.value - minY) / (maxY - minY)) * chartHeight;
      return {
        point,
        x: gap + i * (barWidth + gap),
        y: chartHeight - barHeight,
        width: barWidth,
        height: barHeight,
        color: point.isPrediction ? predictionColor : primaryColor,
      };
    });

    // Y-axis ticks
    const yTicks = [];
    const step = maxY / 5;
    for (let i = 0; i <= 5; i++) {
      const value = step * i;
      yTicks.push({
        value,
        y: chartHeight - (value / maxY) * chartHeight,
      });
    }

    return { bars, yTicks };
  }, [dataPoints, chartWidth, chartHeight, primaryColor, predictionColor]);

  return (
    <svg width={width} height={height} className={styles.svg}>
      <defs>
        <linearGradient id="barGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={primaryColor} stopOpacity="1" />
          <stop offset="100%" stopColor={primaryColor} stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="predictionBarGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={predictionColor} stopOpacity="1" />
          <stop offset="100%" stopColor={predictionColor} stopOpacity="0.6" />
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
            <text x={-8} y={tick.y + 4} textAnchor="end" fontSize={10} fill="#666">
              {tick.value.toFixed(1)}
            </text>
          </g>
        ))}

        {/* Bars */}
        {bars.map((bar, i) => {
          const isHovered = hoveredPoint?.time === bar.point.time;
          const fillOpacity = isHovered ? 1 : 0.85;

          return (
            <g key={i}>
              <rect
                x={bar.x}
                y={bar.y}
                width={bar.width}
                height={bar.height}
                fill={bar.point.isPrediction ? 'url(#predictionBarGradient)' : 'url(#barGradient)'}
                opacity={fillOpacity}
                rx={2}
                style={{ cursor: 'pointer', transition: 'opacity 0.2s ease' }}
                onMouseEnter={() => onHover(bar.point)}
                onMouseLeave={() => onHover(null)}
                onClick={() => onClick(bar.point)}
              />
              {isHovered && (
                <text
                  x={bar.x + bar.width / 2}
                  y={bar.y - 6}
                  textAnchor="middle"
                  fontSize={11}
                  fontWeight="600"
                  fill={bar.color}
                >
                  {bar.point.value.toFixed(2)}
                </text>
              )}
              {bar.point.isPrediction && (
                <rect
                  x={bar.x}
                  y={bar.y}
                  width={bar.width}
                  height={bar.height}
                  fill="none"
                  stroke={predictionColor}
                  strokeWidth={2}
                  strokeDasharray="4,2"
                  rx={2}
                />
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
