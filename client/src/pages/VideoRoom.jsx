
import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import io from "socket.io-client";
import {Mic,MicOff,Video,VideoOff,PhoneOff,} from "lucide-react";
import "./VideoRoom.css";

const socket = io("http://10.83.114.181:3000");

const servers = {
  iceServers: [
    {
      urls: "stun:stun.l.google.com:19302",
    },
    {
      urls: "turn:openrelay.metered.ca:80",
      username: "openrelayproject",
      credential: "openrelayproject",
    },
  ],
};

const VideoRoom = () => {
  const { roomId } = useParams();

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);

  const peerConnection = useRef(null);

  const [stream, setStream] = useState(null);

  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);

  useEffect(() => {

    return () => {
      if (peerConnection.current) {
        peerConnection.current.close();
      }

      socket.off("user-joined");
      socket.off("offer");
      socket.off("answer");
      socket.off("ice-candidate");
      };
      }, []);

  const start = async () => {
    try {
       const localStream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });

      setStream(localStream);

      if (localVideoRef.current) {
        localVideoRef.current.srcObject =
          localStream;
      }

      createPeerConnection(localStream);

 socket.emit("join-room", roomId);

      /* USER JOINED */

 socket.on("user-joined", async () => {
        const offer =
          await peerConnection.current.createOffer();
          await peerConnection.current.setLocalDescription(offer);

 socket.emit("offer", { roomId, offer,});});

      /* RECEIVE OFFER */

      socket.on("offer", async ({ offer }) => {
        await peerConnection.current.setRemoteDescription(
        new RTCSessionDescription(offer)
        );

        const answer =
          await peerConnection.current.createAnswer();
          await peerConnection.current.setLocalDescription(answer );

        socket.emit("answer", {
          roomId,
          answer,
        });
      });

      /* RECEIVE ANSWER */

      socket.on("answer", async ({ answer }) => {
        await peerConnection.current.setRemoteDescription(
          new RTCSessionDescription(answer)
        );
      });

      /* ICE */

      socket.on(
        "ice-candidate",
        async ({ candidate }) => {
          try {
            if (candidate) {
              await peerConnection.current.addIceCandidate(
                new RTCIceCandidate(candidate)
              );
            }
          } catch (error) {
            console.log(error);
          }
        }
      );
    } catch (error) {
      console.log(error);
    }
  };

  const createPeerConnection = (localStream) => { peerConnection.current = new RTCPeerConnection(servers);
    /* SEND TRACKS */

    localStream.getTracks().forEach((track) => {
    peerConnection.current.addTrack(track,localStream);});
    /* REMOTE STREAM */
    peerConnection.current.ontrack = (event ) => {remoteVideoRef.current.srcObject = event.streams[0];};
    /* ICE */
    peerConnection.current.onicecandidate = (event) => {if (event.candidate) {socket.emit("ice-candidate", {roomId,candidate: event.candidate,});}};};
  /* MIC */

  const toggleMic = () => {
      stream.getAudioTracks()[0].enabled =
      !stream.getAudioTracks()[0].enabled;

    setMicOn(stream.getAudioTracks()[0].enabled);};

  /* CAMERA */

  const toggleCamera = () => {
    stream.getVideoTracks()[0].enabled =
      !stream.getVideoTracks()[0].enabled;

    setCameraOn( stream.getVideoTracks()[0].enabled);
  };

  return (
    <div className="video-room">

      {/* HEADER */}

      <div className="room-header">
        <div><h1 className="room-title"> Video Meeting</h1>
              <p className="room-id">Room ID: {roomId}</p>
        </div>
      </div>
      {/* VIDEOS */}

      <div className="video-section">

        <div className="video-container">

          {/* LOCAL */}

          <div className="video-box">
            <video ref={localVideoRef} autoPlay muted playsInline className="video-player"/>
            <p className="video-name">You </p>
          </div>

          {/* REMOTE */}

          <div className="video-box">
            <video ref={remoteVideoRef} autoPlay playsInline className="video-player"/>
            <p className="video-name"> Remote User</p>
          </div>
        </div>
      </div>

      {/* CONTROLS */}

      <div className="controls-wrapper">
      <div className="controls">
        <button onClick={start}className="join-btn"> ALLOW</button>
          <button onClick={toggleMic}className="control-btn" >
            {micOn ? (
              <Mic size={28} />
            ) : (
              <MicOff size={28} />
            )}</button>

      <button onClick={toggleCamera}className="control-btn">
            {cameraOn ? (
              <Video size={28} />
            ) : (
              <VideoOff size={28} />
            )}</button>

      <button className="control-btn end-call"><PhoneOff size={30} /></button>

        </div>
      </div>
    </div>
  );
};

export default VideoRoom;

