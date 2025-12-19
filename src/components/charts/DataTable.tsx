import React from 'react';
import { css } from '@emotion/css';
import { useTheme2 } from '@grafana/ui';
import { DataPoint } from '../../types';

/**
 * DataTable Component
 * Developed by Kerem Özdemir - 2023502084
 */

interface DataTableProps {
  dataPoints: DataPoint[];
  height: number;
}

export const DataTable: React.FC<DataTableProps> = ({ dataPoints, height }) => {
  const theme = useTheme2();
  const styles = getStyles(theme);

  return (
    <div className={styles.container} style={{ maxHeight: height }}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Time</th>
            <th>Value</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          {dataPoints.map((point, i) => (
            <tr key={i} className={point.isPrediction ? styles.predictionRow : ''}>
              <td>{new Date(point.time).toLocaleString()}</td>
              <td>{point.value.toFixed(4)}</td>
              <td>
                <span className={point.isPrediction ? styles.predictionBadge : styles.actualBadge}>
                  {point.isPrediction ? '🤖 AI Prediction' : '📊 Actual'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const getStyles = (theme: any) => ({
  container: css`
    overflow-y: auto;
    border-radius: 4px;
    border: 1px solid ${theme.colors.border.weak};
  `,
  table: css`
    width: 100%;
    border-collapse: collapse;
    font-size: 12px;

    th,
    td {
      padding: 8px 12px;
      text-align: left;
      border-bottom: 1px solid ${theme.colors.border.weak};
    }

    th {
      background: ${theme.colors.background.secondary};
      font-weight: 600;
      position: sticky;
      top: 0;
      z-index: 1;
    }

    tbody tr:hover {
      background: ${theme.colors.background.secondary};
    }
  `,
  predictionRow: css`
    background: ${theme.colors.success.transparent};
  `,
  actualBadge: css`
    padding: 2px 8px;
    border-radius: 10px;
    background: ${theme.colors.primary.transparent};
    color: ${theme.colors.primary.text};
    font-size: 11px;
  `,
  predictionBadge: css`
    padding: 2px 8px;
    border-radius: 10px;
    background: ${theme.colors.success.transparent};
    color: ${theme.colors.success.text};
    font-size: 11px;
  `,
});
