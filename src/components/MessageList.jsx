import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import axios from 'axios'

const MessageList = () => {
    
    const [messages, setMessages] = useState([]);

    const fetchMessages = () => {
        axios.get('https://react-pager-899c4-default-rtdb.asia-southeast1.firebasedatabase.app/message.json')
        .then(resp => {
            console.log(resp.data); // this is an object, it contains key-value pair, key is the messageId and value is the object of entry(name and message) we submitted via form
            // now we need to extract the value associated with each key (messageId) and push it into an array, eventually creating an array of objects(entries made via frontend using form)
            let messageList = [];   // array of objects
            for (let messageId in resp.data){
                messageList.push(resp.data[messageId]);
            }
            console.log(messageList)
            // we just want to display the latest 5 messages, so for that we need to reverse the current array, and get the latest 5 elements(messages) in the array....
            messageList.reverse();
            let top5messages = messageList.slice(0, 5);
            setMessages(top5messages);
        });
    }

    useEffect(() => {
        fetchMessages();
    }, []);

    console.log(messages)

  return (
    <div className="message-container">
        {messages.length > 0 && messages.map(msg => 
            <div className="message-card">
                <div className="user-name">{msg.name}</div>
                <div className="user-message">{msg.message}</div>
            </div>
        )}
    </div>
    
    
  )
}

export default MessageList