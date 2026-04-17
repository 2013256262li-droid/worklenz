import React from 'react';
import { IProjectViewModel } from '@/types/project/projectViewModel.types';
import { Tag, Tooltip, Badge, Space } from '@/shared/antd-imports';
import { WarningOutlined, CheckCircleOutlined, ClockCircleOutlined, ExclamationCircleOutlined } from '@/shared/antd-imports';

interface ProjectStatusIndicatorProps {
  record: IProjectViewModel;
  showLabel?: boolean;
}

export const ProjectStatusIndicator: React.FC<ProjectStatusIndicatorProps> = ({ 
  record, 
  showLabel = false 
}) => {
  const now = new Date();
  const endDate = record.end_date ? new Date(record.end_date) : null;
  
  const isOverdue = endDate && endDate < now && record.progress !== 100;
  const isAtRisk = endDate && (endDate.getTime() - now.getTime()) < 7 * 24 * 60 * 60 * 1000 && record.progress < 80;
  const isCompleted = record.progress === 100;

  const getStatusBadge = () => {
    if (isOverdue) {
      return (
        <Tooltip title="项目已逾期">
          <Badge 
            count={<ExclamationCircleOutlined style={{ color: '#fff', fontSize: '10px' }} />}
            style={{ backgroundColor: '#ff4d4f', width: '16px', height: '16px', lineHeight: '16px', fontSize: '10px' }}
          />
        </Tooltip>
      );
    }
    
    if (isAtRisk && !isCompleted) {
      return (
        <Tooltip title="项目存在风险（7天内到期，进度不足80%）">
          <Badge 
            count={<WarningOutlined style={{ color: '#fff', fontSize: '10px' }} />}
            style={{ backgroundColor: '#faad14', width: '16px', height: '16px', lineHeight: '16px', fontSize: '10px' }}
          />
        </Tooltip>
      );
    }
    
    if (isCompleted) {
      return (
        <Tooltip title="项目已完成">
          <Badge 
            count={<CheckCircleOutlined style={{ color: '#fff', fontSize: '10px' }} />}
            style={{ backgroundColor: '#52c41a', width: '16px', height: '16px', lineHeight: '16px', fontSize: '10px' }}
          />
        </Tooltip>
      );
    }
    
    return (
      <Tooltip title="项目进行中">
        <Badge 
          count={<ClockCircleOutlined style={{ color: '#fff', fontSize: '10px' }} />}
          style={{ backgroundColor: '#1890ff', width: '16px', height: '16px', lineHeight: '16px', fontSize: '10px' }}
        />
      </Tooltip>
    );
  };

  const getStatusTag = () => {
    if (isOverdue) {
      return (
        <Tag color="red" style={{ margin: 0, fontSize: '11px', padding: '2px 8px' }}>
          <ExclamationCircleOutlined style={{ marginRight: 4 }} />
          已逾期
        </Tag>
      );
    }
    
    if (isAtRisk && !isCompleted) {
      return (
        <Tag color="orange" style={{ margin: 0, fontSize: '11px', padding: '2px 8px' }}>
          <WarningOutlined style={{ marginRight: 4 }} />
          存在风险
        </Tag>
      );
    }
    
    if (isCompleted) {
      return (
        <Tag color="success" style={{ margin: 0, fontSize: '11px', padding: '2px 8px' }}>
          <CheckCircleOutlined style={{ marginRight: 4 }} />
          已完成
        </Tag>
      );
    }
    
    return (
      <Tag color="blue" style={{ margin: 0, fontSize: '11px', padding: '2px 8px' }}>
        <ClockCircleOutlined style={{ marginRight: 4 }} />
        进行中
      </Tag>
    );
  };

  return (
    <Space size={4} align="center">
      {getStatusBadge()}
      {showLabel && getStatusTag()}
    </Space>
  );
};

export default ProjectStatusIndicator;