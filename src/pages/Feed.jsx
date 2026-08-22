import React from 'react';
import { Newspaper, Heart, Share2, MessageCircle, Sparkles, Clock } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Feed = () => {
  const { feedPosts, toggleLikePost, whatsappNumber } = useStore();

  const handleSharePost = (post) => {
    const text = `✨ *DAGLOW STORE UPDATE* ✨\n\n"${post.content}"\n\nCheck out DaGlow Store for luxury beauty & fashion drops!`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleInquirePost = (post) => {
    const text = `Hi DaGlow, I am inquiring about your recent store post: "${post.content.slice(0, 60)}..."`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-16">
      
      {/* Header */}
      <div className="text-center space-y-3 pt-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-glow-card border border-glow-gold/40 text-glow-gold text-xs font-semibold">
          <Newspaper className="w-3.5 h-3.5" />
          <span>Live News & Announcement Feed</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-glow-cream">
          DaGlow <span className="text-gold-gradient">Timeline Feed</span>
        </h1>
        <p className="text-xs sm:text-sm text-glow-muted max-w-md mx-auto">
          Stay connected with daily restock announcements, beauty tips, and direct posts from our store team!
        </p>
      </div>

      {/* Feed Posts Timeline */}
      {feedPosts.length === 0 ? (
        <div className="py-16 text-center bg-glow-card/40 rounded-3xl border border-glow-border space-y-3">
          <Newspaper className="w-12 h-12 text-glow-muted mx-auto" />
          <h3 className="font-serif text-lg text-glow-cream">No feed posts yet</h3>
          <p className="text-xs text-glow-muted">Check back soon for new announcements and updates!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {feedPosts.map((post) => (
            <div
              key={post.id}
              className="bg-glow-card/80 border border-glow-border/70 rounded-3xl p-6 sm:p-8 space-y-5 shadow-glow-card hover:border-glow-gold/40 transition-all duration-300"
            >
              {/* Author Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full border border-glow-gold/50 overflow-hidden">
                    <img src="/logo.png" alt="DaGlow Official" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-serif text-sm font-bold text-glow-cream flex items-center gap-1.5">
                      <span>DaGlow Store</span>
                      <Sparkles className="w-3.5 h-3.5 text-glow-gold" />
                    </h3>
                    <span className="text-[11px] text-glow-muted flex items-center gap-1">
                      <Clock className="w-3 h-3 text-glow-gold" />
                      {new Date(post.createdAt).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                </div>

                <span className="text-[10px] uppercase font-bold text-glow-gold bg-glow-gold/10 px-3 py-1 rounded-full border border-glow-gold/30">
                  Official Post
                </span>
              </div>

              {/* Content Body */}
              <p className="text-xs sm:text-sm text-glow-cream/90 leading-relaxed whitespace-pre-line font-medium">
                {post.content}
              </p>

              {/* Optional Post Image */}
              {post.image && (
                <div className="rounded-2xl overflow-hidden border border-glow-border/60 max-h-96 bg-black">
                  <img
                    src={post.image}
                    alt="Feed Attachment"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Footer Interactive Actions */}
              <div className="pt-4 border-t border-glow-border/40 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {/* Like Button */}
                  <button
                    onClick={() => toggleLikePost(post.id)}
                    className="flex items-center gap-1.5 text-xs text-glow-cream/80 hover:text-red-400 transition-colors"
                  >
                    <Heart className={`w-4 h-4 ${post.likes > 0 ? 'text-red-500 fill-red-500' : ''}`} />
                    <span>{post.likes}</span>
                  </button>

                  {/* Share Post */}
                  <button
                    onClick={() => handleSharePost(post)}
                    className="flex items-center gap-1.5 text-xs text-glow-cream/80 hover:text-glow-gold transition-colors"
                  >
                    <Share2 className="w-4 h-4 text-glow-gold" />
                    <span>Share</span>
                  </button>
                </div>

                <button
                  onClick={() => handleInquirePost(post)}
                  className="flex items-center gap-1 text-[11px] font-semibold text-glow-gold hover:underline"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-glow-gold" />
                  <span>Inquire Now</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
