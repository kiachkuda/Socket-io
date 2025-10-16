
import { useState } from 'react';
import './App.css';

import io from 'socket.io-client';
import Chat from './components/Chat';

const socket = io.connect("localhost:3001");

function App() {

  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("");
  const [showChat, setShowChat] = useState(false);

  const joinRoom = () => {
    if(username !== "" && room !== ""){
      socket.emit("join_room", room);
      setShowChat(true);
    }
  }

  return (
    <div className="App">
      { !showChat ? (
      <div className="chat-area">
      <p>Join a Room</p>
      <input type="text" 
      placeholder='username...'
      onChange={ (e) => {
        setUsername(e.target.value)
      }}
       /> 
      <input type="text" 
      placeholder='Room...' 
      onChange={ (e) => {
        setRoom(e.target.value)
      }}
      />
      <button onClick={joinRoom}>Join Room</button>
      </div>
      )
      :
      (
      <Chat socket={socket} username={username} room={room} />
    )
    }
    </div>
  );
}

export default App;
