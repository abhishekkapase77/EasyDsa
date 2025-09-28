import React, { useState } from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
// Helpers for base64 conversion
function arrayBufferToBase64(buffer) {
  let binary = "";
  const bytes = new Uint8Array(buffer);
  for (let b of bytes) binary += String.fromCharCode(b);
  return window.btoa(binary);
}

function base64ToArrayBuffer(base64) {
  const binary = window.atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}

// Key derivation
async function getKey(passphrase, salt) {
  const enc = new TextEncoder();
  const keyMaterial = await window.crypto.subtle.importKey(
    "raw",
    enc.encode(passphrase),
    "PBKDF2",
    false,
    ["deriveKey"]
  );

  return await window.crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt,
      iterations: 100000,
      hash: "SHA-256",
    },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}

export default function EncryptDecryptWithFile() {
  const [text, setText] = useState("");
  const [pass, setPass] = useState("");
  const [cipher, setCipher] = useState("");
  const [decrypted, setDecrypted] = useState("");

  // Handle file upload
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setText(ev.target.result);
    reader.readAsText(file);
  };

  // Encrypt
  const encrypt = async () => {
    if (!text || !pass) return alert("Enter text & passphrase");

    const salt = window.crypto.getRandomValues(new Uint8Array(16));
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const key = await getKey(pass, salt);

    const enc = new TextEncoder();
    const encrypted = await window.crypto.subtle.encrypt(
      { name: "AES-GCM", iv },
      key,
      enc.encode(text)
    );

    const combined = new Uint8Array(salt.byteLength + iv.byteLength + encrypted.byteLength);
    combined.set(salt, 0);
    combined.set(iv, salt.byteLength);
    combined.set(new Uint8Array(encrypted), salt.byteLength + iv.byteLength);

    setCipher(arrayBufferToBase64(combined.buffer));
    setDecrypted("");
  };

  // Decrypt
  const decrypt = async () => {
    if (!cipher || !pass) return alert("Enter cipher & passphrase");

    try {
      const raw = base64ToArrayBuffer(cipher);
      const salt = raw.slice(0, 16);
      const iv = raw.slice(16, 28);
      const data = raw.slice(28);

      const key = await getKey(pass, new Uint8Array(salt));
      const decryptedBuffer = await window.crypto.subtle.decrypt(
        { name: "AES-GCM", iv: new Uint8Array(iv) },
        key,
        data
      );

      const dec = new TextDecoder();
      setDecrypted(dec.decode(decryptedBuffer));
    } catch {
      alert("Decryption failed! Wrong passphrase or corrupted data.");
    }
  };

  // Download encrypted text
  const downloadCipher = () => {
    if (!cipher) return;
    const blob = new Blob([cipher], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "encrypted.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <>
    <Navbar/>
    <div className="max-w-2xl mx-auto p-6 bg-gray-50 shadow-lg rounded-xl mt-10">
      <h2 className="text-2xl font-bold text-center mb-6 text-indigo-600">
        AES-GCM Encrypt / Decrypt with File Upload
      </h2>

      <div className="mb-3">
        <textarea
          rows={5}
          className="w-full p-3 border rounded mb-2"
          placeholder="Type text here or upload a file"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <input type="file" accept=".txt" onChange={handleFile} />
      </div>

      <input
        type="password"
        className="w-full p-3 border rounded mb-3"
        placeholder="Enter passphrase"
        value={pass}
        onChange={(e) => setPass(e.target.value)}
      />

      <div className="flex gap-3 mb-6">
        <button
          onClick={encrypt}
          className="flex-1 bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700"
        >
          Encrypt
        </button>
        <button
          onClick={decrypt}
          className="flex-1 bg-green-600 text-white p-2 rounded hover:bg-green-700"
        >
          Decrypt
        </button>
        <button
          onClick={downloadCipher}
          className={`flex-1 ${cipher ? "bg-yellow-600 hover:bg-yellow-700" : "bg-gray-400 cursor-not-allowed"} text-white p-2 rounded`}
          disabled={!cipher}
        >
          Download Cipher
        </button>
      </div>

      <div className="mb-4">
        <h3 className="font-semibold">Encrypted (Base64):</h3>
        <textarea
          rows={4}
          className="w-full p-3 border rounded bg-gray-100 break-all"
          value={cipher}
          readOnly
        />
      </div>

      <div>
        <h3 className="font-semibold">Decrypted Text:</h3>
        <textarea
          rows={4}
          className="w-full p-3 border rounded bg-gray-100"
          value={decrypted}
          readOnly
        />
      </div>
    </div>
      <Footer/>
    </>
  );
}
