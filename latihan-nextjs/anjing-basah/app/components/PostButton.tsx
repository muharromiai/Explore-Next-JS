"use client";
import { useState } from "react";

export default function PostButton({ title }: { title: string }) {
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null);

  const handleClick = () => {
    setSelectedTitle(title);
  };

  return (
    <div style={{ marginTop: '10px' }}>
      <button onClick={handleClick} style={{ padding: '5px' }}>
        Tampilkan Judul
      </button>
      {}
      {selectedTitle && (
        <p style={{ color: 'green', fontWeight: 'bold' }}>
          Judul yg dipilih: {selectedTitle}
        </p>
      )}
    </div>
  );
}