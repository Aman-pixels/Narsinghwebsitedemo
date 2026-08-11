import React from 'react';
import { instagramData } from '../data/instagram';

export default function InstagramSection() {
  const handleFollowClick = () => {
    window.open(instagramData.profileUrl, '_blank');
  };

  return (
    <section id="instagram" className="py-16 sm:py-24 lg:py-32 bg-brand-bg text-brand-black border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-3">
          <div>
            <h2 className="text-xl sm:text-3xl lg:text-4xl font-light tracking-tight uppercase text-brand-black">
              Follow Along
            </h2>
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-0.5 text-xs sm:text-sm text-brand-mutedGray hover:text-brand-black transition-colors font-light block"
            >
              {instagramData.username}
            </a>
          </div>

          <div>
            <button
              onClick={handleFollowClick}
              className="text-xs uppercase tracking-widest font-semibold text-brand-black hover:opacity-60 active:opacity-40 min-h-[44px] flex items-center"
            >
              Follow on Instagram →
            </button>
          </div>
        </div>

        {/* 2-Column Mobile / 6-Column Desktop Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {instagramData.posts.map((post) => (
            <a
              key={post.id}
              href={instagramData.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group aspect-square overflow-hidden bg-brand-cream border border-brand-border/40 block active:opacity-90"
            >
              <img
                src={post.image}
                alt="Instagram post photography"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
