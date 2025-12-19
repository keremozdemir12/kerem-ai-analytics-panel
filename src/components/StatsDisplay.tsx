import React from 'react';
import { css } from '@emotion/css';
import { Icon } from '@grafana/ui';
import { Statistics } from '../types';

/**
 * StatsDisplay Component
 * Developed by Kerem Özdemir - 2023502084
 */

interface StatsDisplayProps {
  stats: Statistics;
  theme: any;
}

export const StatsDisplay: React.FC<StatsDisplayProps> = ({ stats, theme }) => {
  const styles = getStyles(theme);

  const trendIcon = stats.trend === 'up' ? 'arrow-up' : stats.trend === 'down' ? 'arrow-down' : 'minus';
  const trendColor =
    stats.trend === 'up'
      ? theme.colors.success.main
      : stats.trend === 'down'
      ? theme.colors.error.main
      : theme.colors.text.secondary;

  return (
    <div className={styles.container}>
      <div className={styles.statCard}>
        <span className={styles.label}>Min</span>
        <span className={styles.value}>{stats.min.toFixed(2)}</span>
      </div>
      <div className={styles.statCard}>
        <span className={styles.label}>Max</span>
        <span className={styles.value}>{stats.max.toFixed(2)}</span>
      </div>
      <div className={styles.statCard}>
        <span className={styles.label}>Average</span>
        <span className={styles.value}>{stats.avg.toFixed(2)}</span>
      </div>
      <div className={styles.statCard}>
        <span className={styles.label}>Count</span>
        <span className={styles.value}>{stats.count}</span>
      </div>
      <div className={styles.statCard}>
        <span className={styles.label}>Trend</span>
        <span className={styles.trendValue} style={{ color: trendColor }}>
          <Icon name={trendIcon as any} />
          {stats.trend.charAt(0).toUpperCase() + stats.trend.slice(1)}
        </span>
      </div>
    </div>
  );
};

const getStyles = (theme: any) => ({
  container: css`
    display: flex;
    gap: 12px;
    padding: 8px 0;
    margin-bottom: 8px;
    flex-wrap: wrap;
  `,
  statCard: css`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 8px 16px;
    background: ${theme.colors.background.secondary};
    border-radius: 6px;
    min-width: 80px;
    flex: 1;
  `,
  label: css`
    font-size: 10px;
    text-transform: uppercase;
    color: ${theme.colors.text.secondary};
    margin-bottom: 2px;
  `,
  value: css`
    font-size: 16px;
    font-weight: 600;
    color: ${theme.colors.text.primary};
  `,
  trendValue: css`
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 14px;
    font-weight: 600;
  `,
});
