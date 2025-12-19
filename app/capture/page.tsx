"use client";

import { useRef, useState } from "react";

export default function Capture() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [image, setImage] = useState<string | null>(null);

  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    if (videoRef.current) {
      videoRef.current.srcObject = stream;
    }
  };

  const captureImage = () => {
    if (!videoRef.current) return;

    const canvas = document.createElement("canvas");
    canvas.width = 300;
    canvas.height = 300;
    const ctx = canvas.getContext("2d");

    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0, 300, 300);
      const imgData = canvas.toDataURL("image/png");
      setImage(imgData);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Capture Image</h1>

      <video
        ref={videoRef}
        autoPlay
        className="w-full max-w-md rounded"
      ></video>

      <div className="flex gap-4 mt-4">
        <button
          onClick={startCamera}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Start Camera
        </button>

        <button
          onClick={captureImage}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Capture
        </button>
      </div>

      {image && (
        <img src={image} className="mt-6 rounded shadow w-64" alt="Captured" />
      )}
    </div>
  );
}
