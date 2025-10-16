import React, { useEffect, useState } from 'react'


function Chat({socket, username, room}) {
    const [currentMessage, setCurrentMessage] = useState('');
    
    const [messageList, setMessageList] = useState([]);

    const sendMessage = async () => {
        if(
            currentMessage !== ""
        ) {
            const messageData = {
            author: username,
            room:room,
            message:currentMessage,
            time: new Date(Date.now()).getHours() + ":" + new Date(Date.now()).getMinutes()
        }

        await socket.emit("send_message", messageData);
        setMessageList( (list) => [...list, messageData]);
        setCurrentMessage('');
        }
        
    }

    useEffect( () => {
        const handleReceiveMessage = (data) => {
            setMessageList((list) => [...list, data]);
        };
        socket.on("receive_message", handleReceiveMessage)

        return () => {
            socket.off("receive_message", handleReceiveMessage)
        }
    }, [socket])

  return (
    <div className='chat-window'>
        <div className='chat-header'>
            <p>Live Chat</p>
        </div>
        <div className='chat-body'>
            {messageList.map( (messageContent, i) => {
                 return (<div key= {i}> 
                    {messageContent.message}

                </div>)
            })}
        </div>
        <div className='chat-footer'>
            <input type='text' placeholder='hey...' onChange={(e)=>{
                setCurrentMessage(e.target.value)
            }}/>
            <button onClick={sendMessage}>&#9658;</button>
        </div>
    </div>
  )
}

export default Chat