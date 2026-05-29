import React, { forwardRef, useEffect, useImperativeHandle, useState } from 'react';

export const MentionList = forwardRef((props: any, ref) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Smileys', 'People', 'Nature', 'Food', 'Travel', 'Activities', 'Objects', 'Symbols', 'Flags'];

  const isEmojiList = props.items.length > 0 && typeof props.items[0] === 'object' && props.items[0].emoji;

  const filteredItems = isEmojiList && activeCategory !== 'All'
    ? props.items.filter((item: any) => item.category === activeCategory)
    : props.items;

  const selectItem = (index: number) => {
    const item = filteredItems[index];

    if (item) {
      if (typeof item === 'object' && item.emoji) {
        props.command(item.emoji);
      } else {
        props.command({ id: item, label: item });
      }
    }
  };

  const upHandler = () => {
    setSelectedIndex(((selectedIndex + filteredItems.length) - 1) % filteredItems.length);
  };

  const downHandler = () => {
    setSelectedIndex((selectedIndex + 1) % filteredItems.length);
  };

  const enterHandler = () => {
    selectItem(selectedIndex);
  };

  useEffect(() => {
    setSelectedIndex(0);
  }, [props.items, activeCategory]);

  useImperativeHandle(ref, () => ({
    onKeyDown: ({ event }: { event: KeyboardEvent }) => {
      if (event.key === 'ArrowUp') {
        upHandler();
        return true;
      }

      if (event.key === 'ArrowDown') {
        downHandler();
        return true;
      }

      if (event.key === 'Enter') {
        enterHandler();
        return true;
      }

      return false;
    },
  }));

  return (
    <div className={`bg-white rounded-xl shadow-2xl border border-zinc-200 animate-in fade-in zoom-in duration-200 flex flex-col overflow-hidden ${
      isEmojiList ? 'w-[360px]' : 'min-w-[180px]'
    }`}>
      {isEmojiList && (
        <div className="flex items-center gap-1 p-2 border-b border-zinc-100 overflow-x-auto no-scrollbar scroll-smooth whitespace-nowrap bg-zinc-50/50">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 text-[11px] font-bold rounded-full transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-purple-600 text-white shadow-md shadow-purple-200'
                  : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className={`p-1 overflow-y-auto max-h-[350px] ${isEmojiList ? 'grid grid-cols-8 gap-1' : 'flex flex-col gap-1'}`}>
        {filteredItems.length ? (
          filteredItems.map((item: any, index: number) => (
            <button
              key={index}
              className={`flex items-center transition-all duration-200 rounded-lg ${
                isEmojiList 
                  ? `justify-center w-10 h-10 text-xl ${index === selectedIndex ? 'bg-purple-100 scale-110 shadow-sm ring-2 ring-purple-400 ring-offset-1' : 'hover:bg-zinc-50'}`
                  : `gap-3 px-3 py-2 text-left w-full ${index === selectedIndex ? 'bg-purple-50 text-purple-700 shadow-sm' : 'hover:bg-zinc-50 text-zinc-600'}`
              }`}
              onClick={() => selectItem(index)}
              title={typeof item === 'object' ? item.name : item}
            >
              {typeof item === 'object' ? (
                isEmojiList ? (
                  <span>{item.emoji}</span>
                ) : (
                  <>
                    <span className="text-xl">{item.emoji}</span>
                    <span className="text-sm font-medium">{item.name}</span>
                  </>
                )
              ) : (
                <>
                  <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center text-[10px] font-bold text-purple-600 uppercase">
                    {item.charAt(0)}
                  </div>
                  <span className="text-sm font-medium">{item}</span>
                </>
              )}
            </button>
          ))
        ) : (
          <div className="px-3 py-4 text-sm text-zinc-400 italic col-span-full text-center">No emojis found in this category</div>
        )}
      </div>
    </div>
  );
});

MentionList.displayName = 'MentionList';
