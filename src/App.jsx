import React, { useState } from "react";
import imageCompression from "browser-image-compression";
import JSZip from "jszip";
import { saveAs } from "file-saver";

export default function App() {
  const [loading, setLoading] = useState(false);

  const handleFolderSelect = async (event) => {
    setLoading(true);
    const files = event.target.files;
    const zip = new JSZip();

    const options = {
      maxSizeMB: 1, // target size per image
      maxWidthOrHeight: 2000,
      useWebWorker: true,
      initialQuality: 0.8, // keeps high clarity
    };

    for (let file of files) {
      if (file.type.startsWith("image/")) {
        const compressed = await imageCompression(file, options);
        zip.file(file.name, compressed);
      }
    }

    const zipBlob = await zip.generateAsync({ type: "blob" });
    saveAs(zipBlob, "compressed_images.zip");

    setLoading(false);
  };

  // return (
  //   <div className="p-6 max-w-xl mx-auto mt-10 bg-white shadow-lg rounded-xl">
  //     <h2 className="text-2xl font-bold mb-4 text-gray-800">
  //       Compress Image Folder (High Quality)
  //     </h2>

  //     <label
  //       htmlFor="folderInput"
  //       className="block w-full p-4 border-2 border-dashed border-blue-400 rounded-lg text-center cursor-pointer hover:bg-blue-50"
  //     >
  //       <p className="text-blue-600 font-medium">Click to select a folder</p>
  //       <p className="text-sm text-gray-500">
  //         All images inside the folder will be compressed
  //       </p>
  //     </label>

  //     <input
  //       id="folderInput"
  //       type="file"
  //       className="hidden"
  //       webkitdirectory="true"
  //       directory="true"
  //       multiple
  //       onChange={handleFolderSelect}
  //     />

  //     {loading && (
  //       <p className="mt-4 text-yellow-600 font-semibold animate-pulse">
  //         Compressing... Please wait
  //       </p>
  //     )}
  //   </div>
  // );
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="p-6 max-w-xl w-full bg-white shadow-lg rounded-xl">
        <h2 className="text-2xl font-bold mb-4 text-gray-800 text-center">
          Compress Image Folder (High Quality)
        </h2>

        <label
          htmlFor="folderInput"
          className="block w-full p-6 border-2 border-dashed border-blue-400 rounded-lg text-center cursor-pointer hover:bg-blue-50"
        >
          <p className="text-blue-600 font-medium">Click to select a folder</p>
          <p className="text-sm text-gray-500">
            All images inside the folder will be compressed
          </p>
        </label>

        <input
          id="folderInput"
          type="file"
          className="hidden"
          webkitdirectory="true"
          directory="true"
          multiple
          onChange={handleFolderSelect}
        />

        {loading && (
          <p className="mt-4 text-yellow-600 text-center font-semibold animate-pulse">
            Compressing... Please wait
          </p>
        )}
      </div>
    </div>
  );
}
