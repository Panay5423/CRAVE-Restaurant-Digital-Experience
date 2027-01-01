import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bookmark,
  Heart,
  Instagram,
  MessageCircle,
  Send,
  X,
} from 'lucide-react';
import { ASSETS, SOCIAL_POSTS, STORY_HIGHLIGHTS, type SocialPost } from '../data/menuData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

interface SocialCampaignSectionProps {
  compact?: boolean;
}

export const SocialCampaignSection: React.FC<SocialCampaignSectionProps> = ({
  compact = false,
}) => {
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});
  const [savedPosts, setSavedPosts] = useState<Record<string, boolean>>({});
  const [activePost, setActivePost] = useState<SocialPost | null>(null);
  const [activeStory, setActiveStory] = useState<(typeof STORY_HIGHLIGHTS)[number] | null>(null);

  const toggleLike = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLikedPosts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSave = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSavedPosts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="bg-cream text-charcoal py-20 md:py-28 border-t border-cream-border">
      <div className="max-w-[1380px] mx-auto px-5 md:px-10">
        {/* Campaign Header */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-cream-border">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-tomato mb-3">
                Social Campaign · @cravekitchen.nyc
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2.8rem,6.2vw,5.4rem)] leading-[0.9] uppercase tracking-tight headline-balance">
                Feed Your Cravings.
              </h2>
            </div>

            <div className="max-w-md space-y-4">
              <p className="text-sm md:text-base text-earth leading-relaxed">
                Late-night burger drops, behind-the-pass steam, and limited wood-fired collaborations captured straight from Crosby Street.
              </p>
              {compact && (
                <Link
                  to="/campaign"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-charcoal hover:text-tomato transition-colors"
                >
                  <span>View Full Campaign</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          </div>
        </Reveal>

        {/* New Product Launch Banner */}
        <Reveal delay={0.08} className="mt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-charcoal text-cream overflow-hidden">
            <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-between gap-8">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-tomato font-semibold mb-4">
                  New Launch · Winter Drop
                </p>
                <h3 className="font-display text-[clamp(2.4rem,4.5vw,3.8rem)] leading-[0.92] font-extrabold uppercase tracking-tight">
                  The Burnt Caramel & Skillet Drop
                </h3>
                <p className="mt-4 text-sm text-earth-light leading-relaxed max-w-sm">
                  Warm 70% dark chocolate baked in cast iron, poured with toasted vanilla gelato, paired beside our thick hand-spun burnt caramel shake.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-4 border-t border-charcoal-border">
                <Link
                  to="/order"
                  className="inline-flex items-center gap-2 bg-tomato hover:bg-tomato-hover text-cream text-xs font-semibold uppercase tracking-[0.08em] px-6 py-3 transition-colors"
                >
                  <span>Order the Drop</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="text-xs text-earth-light tabular-nums">
                  Nightly after 5 PM · $19 Combo
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 relative min-h-[280px] lg:min-h-[380px] overflow-hidden">
              <ResilientImage
                src={ASSETS.dessert}
                alt="Warm dark chocolate skillet cookie and salted caramel craft milkshake"
                objectPosition="52% 52%"
                className="w-full h-full lg:h-full transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-cream">
                <span className="font-display text-xl md:text-2xl uppercase tracking-wide">
                  Available In-House & Delivery
                </span>
                <span className="text-xs uppercase tracking-[0.12em] text-cream/85 hidden sm:inline">
                  Limited Nightly Batch
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Instagram Story-Style Graphic Row */}
        <Reveal delay={0.1} className="mt-14">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display text-2xl font-bold uppercase tracking-tight">
              Story Reels
            </h3>
            <span className="text-xs text-earth">Tap any frame to preview</span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {STORY_HIGHLIGHTS.map((story) => (
              <button
                key={story.id}
                type="button"
                onClick={() => setActiveStory(story)}
                className="group relative aspect-[9/14] overflow-hidden bg-charcoal text-left cursor-pointer"
              >
                <ResilientImage
                  src={story.image}
                  alt={story.headline}
                  objectPosition={story.imagePosition}
                  className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/45" />

                {/* Top progress bar motif */}
                <div className="absolute top-3 left-3 right-3 flex gap-1.5">
                  <span className="h-[2px] flex-1 bg-cream/90" />
                  <span className="h-[2px] flex-1 bg-cream/35" />
                </div>

                <div className="absolute top-7 left-4 right-4 flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-cream/90">
                  <span>{story.kicker}</span>
                  <span className="font-display font-bold tracking-wider">CRAVE</span>
                </div>

                <div className="absolute bottom-5 left-4 right-4">
                  <p className="font-display text-[1.7rem] leading-[0.95] font-extrabold uppercase text-cream">
                    {story.headline}
                  </p>
                  <p className="mt-1.5 text-xs text-cream/80 leading-snug">
                    {story.detail}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </Reveal>

        {/* Instagram Post Grid */}
        <Reveal delay={0.12} className="mt-16">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5">
              <Instagram className="w-4 h-4 text-tomato" />
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight">
                Live Social Feed
              </h3>
            </div>
            <span className="text-xs text-earth">6 recent campaign posts</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SOCIAL_POSTS.map((post) => {
              const isLiked = !!likedPosts[post.id];
              const isSaved = !!savedPosts[post.id];
              const displayLikes = post.likes + (isLiked ? 1 : 0);

              return (
                <article
                  key={post.id}
                  onClick={() => setActivePost(post)}
                  className="group bg-cream-surface border-b border-cream-border flex flex-col cursor-pointer"
                >
                  <div className="relative aspect-square overflow-hidden bg-charcoal">
                    {post.type === 'campaign' ? (
                      <div className="w-full h-full bg-tomato text-cream p-8 flex flex-col justify-between">
                        <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-cream/85">
                          <span>CRAVE Campaign</span>
                          <span>2026</span>
                        </div>
                        <div>
                          <p className="font-display font-extrabold text-[3.4rem] leading-[0.88] uppercase tracking-tight">
                            {post.campaignTitle}
                          </p>
                          <p className="mt-4 text-sm text-cream/90">
                            {post.campaignSubtitle}
                          </p>
                        </div>
                        <div className="flex items-center justify-between border-t border-cream/25 pt-3 text-xs uppercase tracking-[0.12em]">
                          <span>@cravekitchen.nyc</span>
                          <span>Crosby St</span>
                        </div>
                      </div>
                    ) : (
                      <ResilientImage
                        src={post.image || ASSETS.heroBurger}
                        alt={post.caption}
                        objectPosition={post.imagePosition}
                        className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                  </div>

                  {/* Post engagement footer */}
                  <div className="p-4 flex flex-col gap-2.5 flex-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={(e) => toggleLike(post.id, e)}
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold tabular-nums cursor-pointer transition-colors ${
                            isLiked ? 'text-tomato' : 'text-charcoal hover:text-tomato'
                          }`}
                          aria-label={isLiked ? 'Unlike post' : 'Like post'}
                        >
                          <Heart
                            className="w-4 h-4"
                            fill={isLiked ? 'currentColor' : 'none'}
                            strokeWidth={1.8}
                          />
                          <span>{displayLikes.toLocaleString()}</span>
                        </button>
                        <span className="inline-flex items-center gap-1.5 text-xs text-earth tabular-nums">
                          <MessageCircle className="w-4 h-4" strokeWidth={1.8} />
                          <span>{post.comments}</span>
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => toggleSave(post.id, e)}
                        className={`cursor-pointer transition-colors ${
                          isSaved ? 'text-tomato' : 'text-earth hover:text-charcoal'
                        }`}
                        aria-label={isSaved ? 'Remove bookmark' : 'Bookmark post'}
                      >
                        <Bookmark
                          className="w-4 h-4"
                          fill={isSaved ? 'currentColor' : 'none'}
                          strokeWidth={1.8}
                        />
                      </button>
                    </div>

                    <p className="text-xs leading-relaxed text-charcoal/90 line-clamp-2">
                      <span className="font-semibold mr-1.5">{post.handle}</span>
                      {post.caption}
                    </p>

                    <span className="text-[11px] uppercase tracking-[0.08em] text-earth mt-auto pt-1">
                      {post.location} · {post.postedAgo}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>

      {/* Interactive Post Detail Modal */}
      <AnimatePresence>
        {activePost && (
          <div
            className="fixed inset-0 z-[75] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Social post preview"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePost(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-4xl bg-charcoal text-cream grid grid-cols-1 md:grid-cols-12 overflow-hidden border border-charcoal-border max-h-[90vh]"
            >
              <div className="md:col-span-7 aspect-square md:aspect-auto bg-charcoal-surface min-h-[260px]">
                {activePost.type === 'campaign' ? (
                  <div className="w-full h-full bg-tomato p-10 flex flex-col justify-between">
                    <span className="text-xs uppercase tracking-[0.16em]">CRAVE Campaign</span>
                    <p className="font-display text-6xl font-extrabold uppercase leading-[0.88]">
                      {activePost.campaignTitle}
                    </p>
                    <p className="text-sm">{activePost.campaignSubtitle}</p>
                  </div>
                ) : (
                  <ResilientImage
                    src={activePost.image || ASSETS.heroBurger}
                    alt={activePost.caption}
                    objectPosition={activePost.imagePosition}
                    className="w-full h-full"
                  />
                )}
              </div>

              <div className="md:col-span-5 flex flex-col p-6 overflow-y-auto">
                <div className="flex items-start justify-between pb-4 border-b border-charcoal-border">
                  <div>
                    <p className="font-semibold text-sm">{activePost.handle}</p>
                    <p className="text-xs text-earth-light">{activePost.location}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActivePost(null)}
                    className="text-earth-light hover:text-cream cursor-pointer"
                    aria-label="Close post"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="py-5 space-y-5 flex-1">
                  <p className="text-sm leading-relaxed text-cream/90">
                    {activePost.caption}
                  </p>
                  <div className="space-y-3 border-t border-charcoal-border pt-4">
                    <p className="text-[11px] uppercase tracking-[0.12em] text-earth-light">
                      Top comments
                    </p>
                    {activePost.sampleComments.map((comment) => (
                      <p key={comment.user} className="text-xs text-cream/85 leading-relaxed">
                        <span className="font-semibold text-cream mr-1.5">{comment.user}</span>
                        {comment.text}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-charcoal-border flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => toggleLike(activePost.id)}
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold tabular-nums cursor-pointer ${
                        likedPosts[activePost.id] ? 'text-tomato' : 'text-cream'
                      }`}
                    >
                      <Heart
                        className="w-4 h-4"
                        fill={likedPosts[activePost.id] ? 'currentColor' : 'none'}
                      />
                      <span>
                        {(activePost.likes + (likedPosts[activePost.id] ? 1 : 0)).toLocaleString()}
                      </span>
                    </button>
                    <Send className="w-4 h-4 text-earth-light" />
                  </div>
                  <Link
                    to="/order"
                    onClick={() => setActivePost(null)}
                    className="text-xs font-semibold uppercase tracking-wider text-tomato hover:text-cream transition-colors"
                  >
                    Order This
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Story Reel Preview Modal */}
      <AnimatePresence>
        {activeStory && (
          <div
            className="fixed inset-0 z-[75] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Story preview"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveStory(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="relative z-10 w-full max-w-[360px] aspect-[9/15] overflow-hidden bg-charcoal border border-charcoal-border"
            >
              <ResilientImage
                src={activeStory.image}
                alt={activeStory.headline}
                objectPosition={activeStory.imagePosition}
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/60" />

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <div className="text-xs text-cream">
                  <p className="font-semibold">@cravekitchen.nyc</p>
                  <p className="text-cream/70">{activeStory.kicker}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveStory(null)}
                  className="w-9 h-9 flex items-center justify-center bg-black/40 text-cream hover:bg-tomato transition-colors cursor-pointer"
                  aria-label="Close story"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="absolute bottom-6 left-5 right-5 space-y-4">
                <div>
                  <h4 className="font-display text-4xl font-extrabold uppercase leading-[0.92] text-cream">
                    {activeStory.headline}
                  </h4>
                  <p className="mt-2 text-sm text-cream/85">{activeStory.detail}</p>
                </div>
                <Link
                  to="/order"
                  onClick={() => setActiveStory(null)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-tomato hover:bg-tomato-hover text-cream text-xs font-semibold uppercase tracking-[0.08em] py-3 transition-colors"
                >
                  <span>Order Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
