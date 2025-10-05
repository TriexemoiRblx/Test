import React from 'react';

export default function TweetFeed({ posts }) {
  return (
    <div className="mt-6 space-y-4">
      {posts.map((post, idx) => (
        <div key={idx} className="bg-gray-900 p-4 rounded-xl text-white">
          <p>{post.text}</p>
          {post.media && (
            post.media.includes('video')
              ? <video src={post.media} controls className="mt-2 rounded" />
              : <img src={post.media} alt="media" className="mt-2 rounded" />
          )}
          <p className="text-sm text-gray-400 mt-2">{new Date(post.timestamp).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
}