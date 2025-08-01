
'use client';

import { useEffect, useState } from "react";
import axios from 'axios';
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const [files, setFiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const getfile = async () => {
    const res = await axios.get('/api/list');
    setFiles(res.data);
  };

  useEffect(() => {
    getfile();
  }, []);

  const uplordfile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      await axios.post('/api/uplord', formData);
      setLoading(false);
      getfile();
    } catch (err) {
      console.error("Upload error:", err);
      setLoading(false);
    }
  };

  const deletefile = async (public_id: string) => {
    try {
      await axios.post('/api/delete', { public_id });
      getfile();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-10">
      <h1 className="text-3xl font-bold mb-4">Next.js + Cloudinary File Storage</h1>

      <input
        type="file"
        onChange={uplordfile}
        className="mb-4 border p-2 text-black"
        disabled={loading}
      />

      {loading && <p>Uploading...</p>}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-5xl">
        {files.map((file) => (
          <div key={file.public_id} className="bg-gray-800 p-2 rounded shadow flex flex-col items-center">
            {file.resource_type === 'image' ? (
              <Image src={file.secure_url} alt={file.public_id} width={200} height={200} className="w-full rounded" />
            ) : file.resource_type === 'video' ? (
              <video src={file.secure_url} controls className="w-full rounded" />
            ) : (
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/8/87/PDF_file_icon.svg"
                alt="PDF"
                className="w-20 h-20 object-contain"
              />
            )}

            <Link href={file.secure_url} target="_blank" className="text-blue-400 underline mt-1 text-sm text-center">
              {file.public_id.split('/').pop()}
            </Link>

            <button
              onClick={() => deletefile(file.public_id)}
              className="mt-2 bg-red-500 text-white py-1 px-3 rounded text-sm"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
