import React from 'react';

const STATUS_STYLES = {
  'Completed':   'bg-emerald-100 text-emerald-700',
  'In Progress': 'bg-amber-100 text-amber-700',
  'Overdue':     'bg-red-100 text-red-600',
  'Not Started': 'bg-gray-100 text-gray-600',
  'Active':      'bg-blue-100 text-blue-700',
  'Inactive':    'bg-gray-100 text-gray-500',
  'Outdated':    'bg-orange-100 text-orange-700',
  'Pending_Review': 'bg-yellow-100 text-yellow-700',
};

const STATUS_TH = {
  'Completed': 'เรียนจบแล้ว',
  'In Progress': 'กำลังเรียน',
  'Overdue': 'เกินกำหนด',
  'Not Started': 'ยังไม่เริ่ม',
};

const StatusBadge = React.memo(function StatusBadge({ status, showThai = false }) {
  const cls = STATUS_STYLES[status] || 'bg-gray-100 text-gray-600';
  const label = showThai ? (STATUS_TH[status] || status) : status;
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${cls}`}>
      {label}
    </span>
  );
});

export default StatusBadge;
