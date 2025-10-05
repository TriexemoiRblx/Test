import React, { useState } from 'react';
import TweetComposer from './components/TweetComposer';
import TweetFeed from './components/TweetFeed';
import Profile from './components/Profile';
import Settings from './components/Settings';
import GradientBackground from './components/GradientBackground';

function App() {
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState({
    name: 'Moi',
    username: 'moi_x',
    bio: 'Yêu công nghệ, thích sáng tạo.',
  });

  const handlePost = (newPost) => setPosts([newPost, ...posts]);
  const handleUpdateUser = (updatedUser) => setUser(updatedUser);

  return (
    <GradientBackground>
      <div className="max-w-2xl mx-auto py-10 space-y-10">
        <Profile user={user} />
        <Settings user={user} onUpdate={handleUpdateUser} />
        <TweetComposer onPost={handlePost} />
        <TweetFeed posts={posts} />
      </div>
    </GradientBackground>
  );
}

export default App;