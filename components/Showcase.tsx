import React from 'react';
import { Project } from '../types';
import { ProjectCard } from './ProjectCard';
import { SearchIcon } from './Icons';

interface ShowcaseProps {
  projects: Project[];
  onProjectSelect: (project: Project) => void;
  filter: 'All' | 'HDB' | 'Condo' | 'Landed';
  onFilterChange: (filter: 'All' | 'HDB' | 'Condo' | 'Landed') => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

export const Showcase: React.FC<ShowcaseProps> = ({ projects, onProjectSelect, filter, onFilterChange, searchTerm, onSearchChange }) => {
  return (
    <section id="showcase" className="py-20 md:py-28 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">Our Work</h2>
            <p className="mt-4 text-lg text-gray-600">
                Explore a curated gallery of real homeowner projects. Get inspired by the possibilities and see the quality our network of professionals delivers.
            </p>
        </div>

        {/* Filter and Search Section */}
        <div className="mb-12 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex-shrink-0">
                <div className="flex space-x-1 bg-gray-200 p-1 rounded-full">
                    {(['All', 'HDB', 'Condo', 'Landed'] as const).map((type) => (
                        <button
                            key={type}
                            onClick={() => onFilterChange(type)}
                            className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                                filter === type
                                    ? 'bg-white text-teal-700 shadow'
                                    : 'text-gray-600 hover:bg-white/60'
                            }`}
                        >
                            {type}
                        </button>
                    ))}
                </div>
            </div>

            <div className="relative w-full md:w-auto">
                <input
                    type="text"
                    placeholder="Search by title, style, location..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="w-full md:w-72 pl-4 pr-10 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <SearchIcon className="w-5 h-5 text-gray-400" />
                </div>
            </div>
        </div>
        
        {projects.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map(project => (
              <ProjectCard key={project.id} project={project} onProjectSelect={onProjectSelect} />
            ))}
          </div>
        ) : (
           <div className="text-center py-16 px-6 bg-white rounded-lg shadow-md">
                <h3 className="text-2xl font-bold text-gray-800">No Projects Found</h3>
                <p className="text-gray-600 mt-2">Try adjusting your filter or search term to find what you're looking for.</p>
           </div>
        )}
      </div>
    </section>
  );
};