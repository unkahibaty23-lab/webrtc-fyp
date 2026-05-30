import { Link, useNavigate } from "react-router-dom";
import {FaVideo,FaDesktop,FaAddressBook,FaEye,FaEyeSlash} from "react-icons/fa";
import "./room.css";

import { useState } from "react";

const API_URL = "http://localhost:3000";

function Room() {

  const navigate = useNavigate();

  const [showForm, setShowForm] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const [roomId, setRoomId] = useState("");

  const [password, setPassword] = useState("");

  const [joinRoomId, setJoinRoomId] = useState("");

  const [showJoinPassword, setShowJoinPassword] = useState(false);

  const [joinPassword,setJoinPassword] = useState("");

  const handleCreateRoom = () => { setShowForm(true); };

  const handleEnterRoom = async () => {

    if (
      roomId.trim() === "" ||
      password.trim() === ""
    ) {

      alert("Please fill all fields");

      return;
    }

    try {

      const response = await fetch(

        `${API_URL}/create-room`, 
        {

          method: "POST",
          headers: {

            "Content-Type":
            "application/json"

          },
          body: JSON.stringify({

            roomId,
            password

          })

        }

      );

      const data = await response.json();

      if (!response.ok) {

        alert(data.message);

        return;
      }

      alert("Room Created");

      navigate(`/video/${roomId}`);

    }

    catch (error) {

      console.log(error);

      alert("Server Error");

    }

  };

  const handleJoinRoom = () => {

    if (joinRoomId.trim() === "") {

      alert("Enter Room ID");

      return;
    }

    setShowJoinPassword(true);

  };

  const handleJoinSubmit = async () => {

    try {

      const response = await fetch(

        `${API_URL}/join-room`,

        {

          method: "POST",

          headers: {

            "Content-Type":
            "application/json"

          },

          body: JSON.stringify({

            roomId: joinRoomId,

            password: joinPassword

          })});

      const data = await response.json();

      if (!response.ok) {

        alert(data.message);

        return;
      }

      alert("Room Joined");

      navigate(`/video/${joinRoomId}`);
    }

    catch (error) {

      console.log(error);

      alert("Server Error");
}};

  return (

    <div className="Room-container">

      <div className="navbar">

            <div className="logo"><img src="/RTC-logo.png"  alt="logo"width="200" height="60"/> </div>

           <div className="menu">

          <Link to="/room"><button className="nav-btn"><FaVideo size={22} /></button> </Link>
          <Link to="/desktop"><button className="nav-btn"><FaDesktop size={22} /></button></Link>
          <Link to="/address"><button className="nav-btn"><FaAddressBook size={22} /></button></Link>

           </div>

           </div>

      <div className="Div-2">
        <div className="img"><img src="/room-meeting.png"alt="image"/> </div>
        <div className="content">
          <h1>Available Rooms</h1>
          <p> Start a meeting by creating a secure room and invite another user for calling.</p>

 {!showForm ? (

         <button className="primary-btn" onClick={handleCreateRoom}>+ Create Room</button>
             ) : (
         <div className="room-form">
         <input type="text"placeholder="Enter Room ID" value={roomId}onChange={(e) =>setRoomId( e.target.value)}/>
         <div className="password-box">
         <input type={showPassword? "text": "password"} placeholder="Enter Password"value={password}onChange={(e) =>setPassword(e.target.value)} />
         <span className="eye-icon"onClick={() =>setShowPassword(!showPassword)}>{showPassword? <FaEyeSlash />: <FaEye />} </span>
              </div>

        <button className="primary-btn"onClick={handleEnterRoom}>Enter </button>

            </div>
          )}
          <p className="or-text">OR</p>
          <div className="join-box">
            <input type="text" placeholder="Enter Room ID" value={joinRoomId}onChange={(e) =>setJoinRoomId(e.target.value)}/>
            {!showJoinPassword ? (
              <button className="primary-btn"onClick={handleJoinRoom}>Join Room</button>
            ) : (
              <div className="room-form">
                <div className="password-box">
                  <input type={ showPassword? "text": "password"} placeholder= "Enter Room Password"value={joinPassword}onChange={(e) =>setJoinPassword(e.target.value)} />
                  <span className="eye-icon"onClick={() =>setShowPassword(!showPassword)}>{showPassword? <FaEyeSlash />: <FaEye />}</span>

                </div>
                   <button className="primary-btn"onClick={handleJoinSubmit}>Enter Room </button>
              </div>
               )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Room;