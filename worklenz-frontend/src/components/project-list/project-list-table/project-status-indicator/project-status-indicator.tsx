import React from 'react';
import { IProjectViewModel } from '@/types/project/projectViewModel.types';
import { Tag, Tooltip, Badge, Space } from '@/shared/antd-imports';
import { CheckCircleOutlined, ClockCircleOutlined, ExclamationCircleOutlined } from '@/shared/antd-imports';

interface ProjectStatusIndicatorProps {
  record: IProjectViewModel;
  showLabel?: boolean;
  showBadge?: boolean;
  compact?: boolean;
}

export const ProjectStatusIndicator: React.FC<ProjectStatusIndicatorProps> = ({ 
  record, 
  showLabel = true,
  showBadge = false,
  compact = false 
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
            count={<ExclamationCircleOutlined style={{ color: '#fff', fontSize: '10px' }} />}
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
    const tagStyle = compact 
      ? { margin: 0, fontSize: '10px', padding: '1px 6px' } 
      : { margin: 0, fontSize: '11px', padding: '2px 8px' };

    if (isOverdue) {
      return (
        <Tooltip title="项目已逾期">
          <Tag color="red" style={tagStyle}>
            <ExclamationCircleOutlined style={{ marginRight: compact ? 2 : 4 }} />
            {compact ? '逾期' : '已逾期'}
          </Tag>
        </Tooltip>
      );
    }
    
    if (isAtRisk && !isCompleted) {
      return (
        <Tooltip title="项目存在风险（7天内到期，进度不足80%）">
          <Tag color="orange" style={tagStyle}>
            <ExclamationCircleOutlined style={{ marginRight: compact ? 2 : 4 }} />
            {compact ? '风险' : '存在风险'}
          </Tag>
        </Tooltip>
      );
    }
    
    if (isCompleted) {
      return (
        <Tooltip title="项目已完成">
          <Tag color="success" style={tagStyle}>
            <CheckCircleOutlined style={{ marginRight: compact ? 2 : 4 }} />
            {compact ? '完成' : '已完成'}
          </Tag>
        </Tooltip>
      );
    }
    
    return (
      <Tooltip title="项目进行中">
        <Tag color="default" style={tagStyle}>
          <ClockCircleOutlined style={{ marginRight: compact ? 2 : 4 }} />
          {compact ? '进行' : '进行中'}
        </Tag>
      </Tooltip>
    );
  };

  if (showBadge && showLabel) {
    return (
      <Space size={4} align="center">
        {getStatusBadge()}
        {getStatusTag()}
      </Space>
    );
  }
  
  if (showBadge) {
    return getStatusBadge();
  }
  
  return getStatusTag();
};

export default ProjectStatusIndicator;