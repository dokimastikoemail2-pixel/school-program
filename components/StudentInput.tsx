
import React from 'react';

interface StudentInputProps {
  studentName: string;
  onStudentNameChange: (name: string) => void;
  onPlaceStudent: () => void;
  isSpinning: boolean;
}

const StudentInput: React.FC<StudentInputProps> = ({ studentName, onStudentNameChange, onPlaceStudent, isSpinning }) => {
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onPlaceStudent();
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
        <input
          id="studentName"
          type="text"
          placeholder="Γράψε το όνομα του μαθητή..."
          className="px-4 py-3 border-2 border-indigo-200 rounded-lg focus:border-indigo-500 focus:outline-none text-lg flex-1 w-full sm:w-auto max-w-md"
          value={studentName}
          onChange={(e) => onStudentNameChange(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={isSpinning}
        />
        <button
          id="placeStudent"
          onClick={onPlaceStudent}
          disabled={isSpinning}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-colors shadow-md disabled:bg-indigo-400 disabled:cursor-not-allowed w-full sm:w-auto"
        >
          {isSpinning ? '🎲 Περιστρέφεται...' : '🎲 Τοποθέτηση'}
        </button>
      </div>
    </div>
  );
};

export default StudentInput;
