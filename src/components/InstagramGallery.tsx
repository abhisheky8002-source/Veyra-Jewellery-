/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { INSTAGRAM_POSTS } from '../data';
import { InstagramPost } from '../types';
import { Heart, MessageCircle, X, ExternalLink, Instagram } from 'lucide-react';

export default function InstagramGallery() {
  const [activePost, setActivePost] = useState<InstagramPost | null>(null);

  const triggerPostRedirection = (post: InstagramPost) => {
    // Open standard simulation post
    window.open(`https://instagram.com`, '_blank');
  };

  return (
    <section
      id="instagram"
      className="relative py-24 bg-luxury-charcoal border-b border-white/[0.02] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-gold-400 text-xs tracking-[0.3em] uppercase block mb-3 font-semibold">
            SOCIAL EXCLUSIVES
          </span>
          <h2 className="font-serif-display text-2xl sm:text-3xl text-white tracking-wider flex items-center justify-center gap-3">
            <Instagram className="h-6 w-6 text-gold-400" /> Catalogues on Instagram
          </h2>
          <div className="h-[1px] w-20 bg-gold-400 mx-auto mt-5" />
          <p className="text-xs sm:text-sm text-gray-400 font-sans tracking-wide mt-5">
            Follow <span className="text-gold-300 font-semibold">@VeyraJewellery</span> to preview daily atelier arrivals, masterwork sketches, and curated gemstone acquisitions.
          </p>
        </div>

        {/* Masonry-Style Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {INSTAGRAM_POSTS.map((post) => (
            <motion.div
              key={post.id}
              onClick={() => setActivePost(post)}
              whileHover={{ y: -4 }}
              className="group relative aspect-square rounded-xl overflow-hidden border border-white/5 cursor-pointer"
            >
              <img
                src={post.image}
                alt={post.caption}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-all duration-700 ease-out"
                referrerPolicy="no-referrer"
              />

              {/* Black Tint Overlay with stats */}
              <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2">
                <div className="flex items-center gap-4 text-white">
                  <span className="flex items-center gap-1 text-sm font-semibold">
                    <Heart className="h-4.5 w-4.5 text-red-500 fill-red-500" /> {post.likes}
                  </span>
                  <span className="flex items-center gap-1 text-sm font-semibold">
                    <MessageCircle className="h-4.5 w-4.5 text-white" /> {Math.floor(Number(post.likes.replace(/,/g, '')) / 25)}
                  </span>
                </div>
                <span className="text-[9px] font-mono tracking-widest text-gold-400 uppercase mt-2">
                  CLICK TO VIEW
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* FULL INSTAGRAM LIGHTBOX PREVIEW */}
      <AnimatePresence>
        {activePost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePost(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-luxury-black rounded-xl border border-gold-400/20 overflow-hidden shadow-2xl z-10 p-4"
            >
              <button
                onClick={() => setActivePost(null)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gold-400 bg-black/40 rounded-full border border-white/5 transition-all z-25"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-col space-y-4">
                {/* Large Instagram Post Image */}
                <div className="rounded-lg overflow-hidden aspect-square max-h-[400px] w-full border border-white/5 bg-luxury-charcoal">
                  <img
                    src={activePost.image}
                    alt={activePost.caption}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Account Details & Caption */}
                <div className="p-4 bg-white/[0.01] border border-white/5 rounded-xl">
                  <div className="flex items-center justify-between border-b border-white/[0.05] pb-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gold-600 via-gold-400 to-gold-600 p-[1.5px]">
                        <div className="w-full h-full rounded-full bg-luxury-black text-gold-400 text-[10px] font-serif-display font-semibold flex items-center justify-center">
                          VY
                        </div>
                      </div>
                      <div>
                        <h4 className="font-sans text-xs text-white font-bold leading-none">veyrajewellery</h4>
                        <span className="text-[10px] text-gray-500 font-sans">Bandra West, Mumbai</span>
                      </div>
                    </div>

                    <button
                      onClick={() => triggerPostRedirection(activePost)}
                      className="text-[10px] font-mono uppercase text-gold-400 hover:text-gold-200 flex items-center gap-1"
                    >
                      <span>Open Instagram</span> <ExternalLink className="h-3 w-3" />
                    </button>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans mb-3 font-light">
                    {activePost.caption}
                  </p>

                  <div className="flex gap-4 items-center text-[10px] text-gray-500 font-mono">
                    <span className="flex items-center gap-1"><Heart className="h-3 w-3 text-red-500 fill-red-500" /> {activePost.likes} Likes</span>
                    <span>•</span>
                    <span>June 13, 2026</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
