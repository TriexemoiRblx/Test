import React from 'react';

export default function Profile({ user }) {
  return (
    <div className="text-white p-6">
      <h2 className="text-2xl font-bold">👤 {user.name}</h2>
      <p>@{user.username}</p>
      <p className="mt-2 text-gray-400">Bio: {user.bio}</p>
    </div>
  );
}