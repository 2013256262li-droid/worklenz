import React from 'react';
import { IProjectViewModel } from '@/types/project/projectViewModel.types';
import { getTaskProgressTitle } from '@/utils/project-list-utils';
import { Tooltip, Progress, Space } from '@/shared/antd-imports';

export const ProgressListProgress: React.FC<{ record: IProjectViewModel }> = ({ record }) => {
  const progress = record.progress || 0;
  const completedTasks = record.completed_tasks_count || 0;
  const totalTasks = record.all_tasks_count || 0;

  const getProgressColor = () => {
    if (progress >= 80) return '#52c41a';
    if (progress >= 50) return '#1890ff';
    if (progress >= 20) return '#faad14';
    return '#f5222d';
  };

  return (
    <Tooltip title={getTaskProgressTitle(record)}>
      <div style={{ minWidth: '120px' }}>
        <Space direction="vertical" size={1}>
          <Progress 
            percent={progress} 
            size="small"
            strokeColor={getProgressColor()}
            strokeWidth={5}
            showInfo={false}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px' }}>
            <span style={{ fontWeight: 500, color: getProgressColor() }}>
              {progress}%
            </span>
            {totalTasks > 0 && (
              <span style={{ color: '#8c8c8c', fontSize: '10px' }}>
                {completedTasks}/{totalTasks}
              </span>
            )}
          </div>
        </Space>
      </div>
    </Tooltip>
  );
};
