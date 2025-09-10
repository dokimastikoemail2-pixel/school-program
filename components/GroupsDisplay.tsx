
import React from 'react';
import type { Group } from '../types';

interface GroupsDisplayProps {
  groups: Group[];
}

const Desk: React.FC<{ studentName: string | null }> = ({ studentName }) => {
  const isOccupied = studentName !== null;
  const baseClasses = "desk rounded p-2 text-center min-h-[40px] flex items-center justify-center transition-all duration-300";
  const emptyClasses = "bg-white border-2 border-dashed text-gray-400";
  const occupiedClasses = "bg-yellow-100 border-2 border-solid border-yellow-300 text-gray-800 font-semibold";
  
  return (
    <div className={`${baseClasses} ${isOccupied ? occupiedClasses : emptyClasses}`}>
      {studentName ?? 'Κενό'}
    </div>
  );
};

const GroupsDisplay: React.FC<GroupsDisplayProps> = ({ groups }) => {
  const groupColors = [
    'border-red-400',
    'border-green-400',
    'border-blue-400',
    'border-orange-400',
    'border-violet-400',
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">👥 Ομάδες Μαθητών</h2>
      <div className="space-y-4">
        {groups.map((group, index) => (
          <div key={group.id} className={`border-2 rounded-lg p-4 bg-gray-50 ${groupColors[index % groupColors.length]}`}>
            <h3 className="font-bold mb-2 text-gray-700">Ομάδα {group.id}</h3>
            <div className="grid grid-cols-2 gap-2">
              {group.students.map((student, deskIndex) => (
                <Desk key={deskIndex} studentName={student} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GroupsDisplay;
