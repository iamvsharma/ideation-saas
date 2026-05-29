'use client';

import { EditorLayout } from '../editor/EditorLayout';
import { BlogPost } from '../../types';
import { useRouter } from 'next/navigation';

interface EditorWrapperProps {
  initialPost?: BlogPost;
}

export const EditorWrapper: React.FC<EditorWrapperProps> = ({ initialPost }) => {
  const router = useRouter();

  const handleSave = async (postData: Partial<BlogPost>) => {
    const isNew = !initialPost?.id;
    const url = isNew ? '/api/blog' : `/api/blog/${initialPost.id}`;
    const method = isNew ? 'POST' : 'PUT';

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postData),
      });
// ...
      router.push('/admin/blog');
      router.refresh();
    } catch (error: any) {
      console.error('Save failed:', error.message);
      alert(error.message);
    }
  };

  return <EditorLayout initialPost={initialPost} onSave={handleSave} />;
};
