
import React, { useState, useEffect } from 'react';
import StudentInput from './components/StudentInput';
import Wheel from './components/Wheel';
import GroupsDisplay from './components/GroupsDisplay';
import type { Group, Message } from './types';

const initialGroups: Group[] = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  students: [null, null, null, null],
}));

const App: React.FC = () => {
  const [studentName, setStudentName] = useState<string>('');
  const [groups, setGroups] = useState<Group[]>(initialGroups);
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [rotation, setRotation] = useState<number>(0);
  const [message, setMessage] = useState<Message | null>(null);
  const [selectedGroupMessage, setSelectedGroupMessage] = useState<string>('Πάτησε "Τοποθέτηση" για να περιστραφεί ο τροχός!');

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);
  
  const handlePlaceStudent = () => {
    const trimmedName = studentName.trim();
    if (!trimmedName) {
      setMessage({ text: '⚠️ Παρακαλώ γράψε το όνομα του μαθητή!', type: 'error' });
      return;
    }
    if (isSpinning) return;

    setIsSpinning(true);
    setMessage(null);
    setSelectedGroupMessage('Ο τροχός περιστρέφεται...');

    const randomSpins = 3 + Math.random() * 2;
    const targetGroupIndex = Math.floor(Math.random() * 5); // 0-4
    const selectedGroupNumber = targetGroupIndex + 1;
    
    const targetAngle = -(targetGroupIndex * 72);
    const randomOffset = (Math.random() - 0.5) * 60; 
    const newRotation = rotation + (randomSpins * 360) + targetAngle + randomOffset;
    
    setRotation(newRotation);

    setTimeout(() => {
      setSelectedGroupMessage(`Επιλέχθηκε: Ομάδα ${selectedGroupNumber}`);
      
      setGroups(currentGroups => {
        const targetGroup = currentGroups.find(g => g.id === selectedGroupNumber);
        const emptyDeskIndex = targetGroup?.students.findIndex(s => s === null);
        
        if (targetGroup && emptyDeskIndex !== -1) {
          const newGroups = currentGroups.map(g => {
            if (g.id === selectedGroupNumber) {
              const newStudents = [...g.students];
              newStudents[emptyDeskIndex] = trimmedName;
              return { ...g, students: newStudents };
            }
            return g;
          });
          setMessage({ text: `✅ Ο/Η ${trimmedName} τοποθετήθηκε στην Ομάδα ${selectedGroupNumber}!`, type: 'success' });
          setStudentName('');
          return newGroups;
        } else {
          setMessage({ text: `❌ Η Ομάδα ${selectedGroupNumber} είναι γεμάτη! Δοκίμασε ξανά.`, type: 'error' });
          return currentGroups;
        }
      });
      
      setIsSpinning(false);
    }, 4000); 
  };

  const getMessageColor = (type: Message['type']) => {
    switch (type) {
      case 'success': return 'text-green-600';
      case 'error': return 'text-red-600';
      case 'info': return 'text-blue-600';
      default: return 'text-gray-700';
    }
  };

  return (
    <div className="min-h-screen p-4 sm:p-6">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-indigo-800">
            🎯 Τοποθέτηση Μαθητών σε Ομάδες
            </h1>
        </header>

        <main>
          <StudentInput
            studentName={studentName}
            onStudentNameChange={setStudentName}
            onPlaceStudent={handlePlaceStudent}
            isSpinning={isSpinning}
          />
          
          <div className={`mt-6 mb-4 text-center text-lg font-semibold h-8 transition-opacity duration-300 ${message ? 'opacity-100' : 'opacity-0'} ${message ? getMessageColor(message.type) : ''}`}>
             {message?.text}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center">
              <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">🎡 Τροχός Ομάδων</h2>
              <div className="flex justify-center">
                <Wheel rotation={rotation} />
              </div>
              <div className="text-center mt-6 text-xl font-semibold text-gray-700 h-8">
                {selectedGroupMessage}
              </div>
            </div>
            
            <GroupsDisplay groups={groups} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
