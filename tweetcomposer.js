import React, { useState } from 'react';

export default function TweetComposer({ onPost }) {
  const [text, setText] = useState('');
  const [media, setMedia] = useState(null);

  const handleSubmit = () => {
    const newPost = {
      text,
      media,
      timestamp: new Date().toISOString(),
    };
    onPost(newPost);
    setText('');
    setMedia(null);
  };

  return (
    <div className="bg-gray-800 p-4 rounded-xl text-white">
      <textarea
        className="w-full bg-gray-700 p-2 rounded"
        placeholder="Bạn đang nghĩ gì?"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <input
        type="file"
        accept="image/*,video/*"
        onChange={(e) => setMedia(URL.createObjectURL(e.target.files[0]))}
        className="mt-2 text-white"
      />
      <button
        onClick={handleSubmit}
        className="mt-2 px-4 py-2 bg-blue-500 rounded hover:bg-blue-600"
      >
        Đăng bài
      </button>
    </div>
  );
}