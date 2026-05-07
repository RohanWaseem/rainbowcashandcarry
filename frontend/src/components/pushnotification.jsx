import React, { useState } from 'react';
import axios from 'axios';

const publicKey = "BE0TaQb1La65NZdLdZCgwmxfyPipy9h9sSOEtTaQzchNFW-tdT8C-0Gk4ttj3oF-3hJdxFw4DuNc-aJ5l_YVVtw";

const App = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const urlBase64ToUint8Array = (base64String) => {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding)
      .replace(/\-/g, '+')
      .replace(/_/g, '/');

    const rawData = atob(base64);
    const outputArray = new Uint8Array(rawData.length);

    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
  };

  const subscribeUser = async () => {
    try {
      if (Notification.permission !== "granted") {
        await Notification.requestPermission();
      }

      const registration = await navigator.serviceWorker.register("/sw.js");
      console.log("Service Worker Registered");

      const existingSubscription = await registration.pushManager.getSubscription();
      if (existingSubscription) {
        await existingSubscription.unsubscribe();
        console.log("Old subscription unsubscribed");
      }

      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(publicKey)
      });

      await axios.post("http://localhost:3000/subscribe", { subscription });
      alert("Subscribed successfully");
    } catch (err) {
      console.error("Subscription error:", err);
      alert("Subscription failed");
    }
  };

  const sendNotification = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3000/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, body })
      });

      const data = await res.json();

      if (res.ok) {
        alert("Notification sent successfully");
        setTitle("");
        setBody("");
      } else {
        alert(data.message || "Notification failed");
      }
    } catch (error) {
      console.error("Notification error:", error);
      alert("Notification not sent");
    }
  };

  return (
    <div className='h-screen w-screen bg-black text-white'>
        <div className=' flex justify-center items-center pt-30'>
    <div style={{ padding: 20 }} className='w-250 h-120  bg-gray-500 '>
      <button onClick={subscribeUser}>Subscribe</button>
      <form onSubmit={sendNotification} style={{ marginTop: 20 }}>
        <label className='text-2xl pl-15'>Title:</label>
        <div className='pl-15 pt-5 '>
        <input
          type="text"
          placeholder="Enter your title"
          className='border w-160 pl-5 h-10 rounded'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        /></div>
        <br />
        <label className='text-2xl pl-15'>Body:</label><br />
        <div className='pt-5 pl-15 '>
        <textarea
          type="text"
          placeholder="Enter your body"
          value={body}
          className='h-20 border rounded w-160  pl-5 pt-2'
          onChange={(e) => setBody(e.target.value)}
        /></div>
        <br /><br />
        <div className='pl-110'>
        <button type="submit" className='w-70 rounded-3xl  h-15 bg-yellow-300 text-black text-2xl font-bold'>Send Notification</button></div>
      </form>
    </div></div>
    </div>
  );
};

export default App;
