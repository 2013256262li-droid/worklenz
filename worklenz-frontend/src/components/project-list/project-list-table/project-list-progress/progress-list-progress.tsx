import React from 'react';
import { IProjectViewModel } from '@/types/project/projectViewModel.types';
import { getTaskProgressTitle } from '@/utils/project-list-utils';
import { Tooltip, Progress, Tag, Space } from '@/shared/antd-imports';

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
      <div style={{ minWidth: '150px' }}>
      <Space direction="vertical" size={2}>
        <Progress 
          percent={progress} 
          size="small"
          strokeColor={getProgressColor()}
          strokeWidth={6}
          showInfo={false}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px' }}>
          <span style={{ fontWeight: 600, color: getProgressColor() }}>
            {progress}%
          </span>
          {totalTasks > 0 && (
            <Tag color="default" style={{ margin: 0, fontSize: '10px', padding: '0 6px' }}>
              {completedTasks}/{totalTasks}
            </Tag>
          )}
        </div>
      </Space>
    </div>
    </Tooltip>
  );
};
