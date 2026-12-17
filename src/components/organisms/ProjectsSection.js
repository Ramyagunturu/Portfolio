'use client';

import React, { useState } from 'react';
import { LayoutGrid, Presentation } from 'lucide-react';
import SectionHeader from '@/components/atoms/SectionHeader';
import TabSwitcher from '@/components/molecules/TabSwitcher';
import ProjectCard from '@/components/molecules/ProjectCard';
import ProjectModal from '@/components/molecules/ProjectModal';
import Carousel from '@/components/molecules/Carousel';
import { projectsList, projectFilters } from '@/data/projects';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [viewMode, setViewMode] = useState('carousel');

  const filteredProjects = projectsList.filter((project) => {
    if (activeFilter === 'all') return true;
    return project.filterType === activeFilter;
  });

  return (
    <section
      id="projects"
      className="py-20 md:py-24 bg-[#170B36] text-white relative"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          theme="dark"
          overline="Project Showcase"
          title="Featured"
          highlight="Builds & Case Studies"
          description="Production web platforms, enterprise migrations, AI-powered full-stack apps, and applied deep learning & cryptography research."
          rightElement={
            <div className="flex flex-wrap items-center gap-3">
              <TabSwitcher
                theme="dark"
                tabs={projectFilters}
                activeTab={activeFilter}
                onTabChange={setActiveFilter}
                layoutId="projectsFilterTab"
              />
              <div className="inline-flex p-1 rounded-full bg-[#1A0E3A]/85 border border-white/10">
                <button
                  type="button"
                  onClick={() => setViewMode('carousel')}
                  aria-label="Carousel view"
                  className={`p-2 rounded-full transition-colors cursor-pointer ${
                    viewMode === 'carousel'
                      ? 'bg-[#673DE6] text-white'
                      : 'text-[#C8C3E6] hover:text-white'
                  }`}
                >
                  <Presentation className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  className={`p-2 rounded-full transition-colors cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-[#673DE6] text-white'
                      : 'text-[#C8C3E6] hover:text-white'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
              </div>
            </div>
          }
        />

        {viewMode === 'carousel' ? (
          <Carousel
            key={activeFilter}
            items={filteredProjects}
            autoPlay={true}
            autoPlayInterval={4200}
            renderItem={(project, index) =>
              project ? (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onSelect={setSelectedProject}
                />
              ) : null
            }
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
