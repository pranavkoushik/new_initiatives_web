import { useState } from 'react';
import { LandingSection } from './components/LandingSection';
import { ProjectView } from './components/ProjectView';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-black">
      {!selectedCategory ? (
        <LandingSection onSelectCategory={setSelectedCategory} />
      ) : (
        <ProjectView 
          category={selectedCategory} 
          onBack={() => setSelectedCategory(null)} 
        />
      )}
    </div>
  );
}