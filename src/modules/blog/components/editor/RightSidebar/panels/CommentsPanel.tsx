'use client';

import React, { useState } from 'react';
import { MessageSquare, Check, CornerDownRight, Trash2, Send } from 'lucide-react';

interface ReviewComment {
  id: string;
  author: string;
  text: string;
  createdAt: Date;
  resolved: boolean;
}

const DEFAULT_COMMENTS: ReviewComment[] = [
  {
    id: '1',
    author: 'Sarah (Editor)',
    text: 'Great explanation of lexing and parsing. Can we add a small code example showing AST structure in Python?',
    createdAt: new Date(Date.now() - 3600000 * 2), // 2 hours ago
    resolved: false,
  },
  {
    id: '2',
    author: 'David (Proofreader)',
    text: 'Typo in the third section: "identation" should be spelled "indentation".',
    createdAt: new Date(Date.now() - 3600000 * 24), // 1 day ago
    resolved: true,
  }
];

export const CommentsPanel = () => {
  const [comments, setComments] = useState<ReviewComment[]>(DEFAULT_COMMENTS);
  const [newComment, setNewComment] = useState('');
  const [authorName, setAuthorName] = useState('Alex (Author)');

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const comment: ReviewComment = {
      id: Date.now().toString(),
      author: authorName.trim() || 'Author',
      text: newComment.trim(),
      createdAt: new Date(),
      resolved: false,
    };

    setComments(prev => [comment, ...prev]);
    setNewComment('');
  };

  const handleResolve = (id: string) => {
    setComments(prev => 
      prev.map(c => c.id === id ? { ...c, resolved: !c.resolved } : c)
    );
  };

  const handleDelete = (id: string) => {
    setComments(prev => prev.filter(c => c.id !== id));
  };

  const openComments = comments.filter(c => !c.resolved);
  const resolvedComments = comments.filter(c => c.resolved);

  return (
    <div className="p-6 space-y-6 flex-1 flex flex-col min-h-0 overflow-y-auto no-scrollbar animate-in fade-in duration-200">
      {/* Title */}
      <div className="flex items-center justify-between shrink-0">
        <span className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">Review Comments</span>
        <span className="text-[10px] font-mono font-bold text-zinc-400">
          {openComments.length} Open / {resolvedComments.length} Resolved
        </span>
      </div>

      {/* Input Form */}
      <form onSubmit={handleAddComment} className="space-y-3 shrink-0 bg-zinc-50 border border-zinc-150 p-4">
        <div className="space-y-1">
          <label className="text-[8px] font-black text-zinc-400 uppercase tracking-wider">Commenter Name</label>
          <input
            type="text"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder="Your name..."
            className="w-full p-2 bg-white border border-zinc-200 text-xs font-bold text-zinc-700 rounded-none focus:outline-none focus:border-zinc-300"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[8px] font-black text-zinc-400 uppercase tracking-wider">Add Note</label>
          <div className="relative">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Suggest changes or note fixes..."
              className="w-full h-20 p-2.5 bg-white border border-zinc-200 text-xs font-medium text-zinc-700 rounded-none focus:outline-none focus:border-zinc-300 resize-none placeholder:text-zinc-300"
            />
            <button
              type="submit"
              disabled={!newComment.trim()}
              className="absolute bottom-2.5 right-2.5 p-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </form>

      {/* Comment List */}
      <div className="flex-1 space-y-4 pb-10">
        {comments.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center space-y-3">
            <MessageSquare className="w-8 h-8 text-zinc-300" />
            <p className="text-xs font-bold text-zinc-950">No feedback notes</p>
            <p className="text-[10px] text-zinc-400 font-medium">Use review notes to draft corrections with editors.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {comments.map((comment) => {
              const formattedTime = comment.createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
              
              return (
                <div 
                  key={comment.id} 
                  className={`p-4 border transition-all rounded-none ${
                    comment.resolved 
                      ? 'bg-zinc-50 border-zinc-200/60 opacity-60' 
                      : 'bg-white border-zinc-150 shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div>
                      <span className={`text-[10px] font-bold uppercase tracking-wider ${comment.resolved ? 'text-zinc-450' : 'text-zinc-700'}`}>
                        {comment.author}
                      </span>
                      <span className="text-[8px] font-mono text-zinc-455 block mt-0.5">
                        {formattedTime}
                      </span>
                    </div>
                    
                    {/* Controls */}
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => handleResolve(comment.id)}
                        className={`p-1 hover:bg-zinc-50 border transition-all cursor-pointer rounded-none ${
                          comment.resolved 
                            ? 'text-emerald-600 border-emerald-100 bg-emerald-50/20' 
                            : 'text-zinc-400 border-zinc-200 hover:text-emerald-600 hover:border-emerald-100'
                        }`}
                        title={comment.resolved ? "Reopen comment" : "Resolve comment"}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(comment.id)}
                        className="p-1 text-zinc-400 hover:text-rose-600 border border-transparent hover:border-rose-100 hover:bg-rose-50/20 transition-all cursor-pointer rounded-none"
                        title="Delete comment"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  
                  <p className={`text-xs leading-relaxed ${comment.resolved ? 'text-zinc-450 line-through' : 'text-zinc-650 font-medium'}`}>
                    {comment.text}
                  </p>
                  
                  {comment.resolved && (
                    <div className="flex items-center gap-1 mt-2.5 text-[9px] font-bold uppercase text-emerald-600">
                      <CornerDownRight className="w-3 h-3" />
                      <span>Resolved</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
