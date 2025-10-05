import React, { useState } from 'react';

export default function Settings({ user, onUpdate }) {
  const [bio, setBio] = useState(user.bio);

  const handleSave = () => {
    onUpdate({ ...user, bio });
  };

  return (
    <div className="text-white p-6">
      <h2 className="text-xl font-bold">⚙️ Cài đặt</h2>
      <label className="block mt-4">Bio:</label>
      <textarea
        className="w-full bg-gray-700 p-2 rounded"
        value={bio}
        onChange={(e) => setBio(e.target.value)}
      />
      <button
        onClick={handleSave}
        className="mt-4 px-4 py-2 bg-green-500 rounded hover:bg-green-600"
      >
        Lưu thay đổi
      </button>
    </div>
  );
}