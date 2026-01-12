import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MessageList from '../components/Messaging/MessageList';
import MessageThread from '../components/Messaging/MessageThread';

const Messages = () => {
  return (
    <div className="messages-page">
      <Routes>
        <Route path="/" element={<MessageList />} />
        <Route path="/:matchId" element={<MessageThread />} />
      </Routes>
    </div>
  );
};

export default Messages;
