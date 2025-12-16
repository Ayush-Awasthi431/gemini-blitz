// client/src/components/SnapStock.jsx
import React, { useState } from "react";
import {
  Camera,
  Send,
  ShoppingBag,
  Image as ImageIcon,
  Loader2,
} from "lucide-react";

/* ---------- IMAGE RESIZE + BASE64 ---------- */
const resizeAndBase64 = (file, maxSize = 768) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    const reader = new FileReader();

    reader.onload = () => (img.src = reader.result);
    reader.onerror = reject;

    img.onload = () => {
      let { width, height } = img;
      if (width > height && width > maxSize) {
        height *= maxSize / width;
        width = maxSize;
      } else if (height > maxSize) {
        width *= maxSize / height;
        height = maxSize;
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);

      const dataUrl = canvas.toDataURL("image/jpeg", 0.7);
      resolve(dataUrl.split(",")[1]);
    };

    reader.readAsDataURL(file);
  });

/* ---------- MAIN COMPONENT ---------- */
export default function SnapStock() {
  const [imagePreview, setImagePreview] = useState(null);
  const [imageBase64, setImageBase64] = useState(null);
  const [summary, setSummary] = useState(
    "Upload an image and analyze your inventory."
  );
  const [loading, setLoading] = useState(false);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImagePreview(URL.createObjectURL(file));
    const base64 = await resizeAndBase64(file);
    setImageBase64(base64);
  };

  const analyze = async () => {
    if (!imageBase64) return;
    setLoading(true);
    setSummary("Analyzing inventory...");

    try {
      const res = await fetch("http://localhost:4000/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                { text: "Analyze this image and summarize visible items." },
                {
                  inlineData: {
                    mimeType: "image/jpeg",
                    data: imageBase64,
                  },
                },
              ],
            },
          ],
        }),
      });

      const data = await res.json();
      const text =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No summary returned.";

      setSummary(text);
    } catch (err) {
      setSummary("Error analyzing image.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 text-white p-3 rounded-xl">
            <ShoppingBag />
          </div>
          <h1 className="text-2xl font-bold">SnapStock</h1>
        </div>

        {/* Image Upload */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold flex items-center gap-2 mb-3">
            <Camera size={18} /> Visual Input
          </h2>

          <label className="border-2 border-dashed rounded-xl flex items-center justify-center h-48 cursor-pointer hover:bg-indigo-50 transition">
            {imagePreview ? (
              <img
                src={imagePreview}
                className="h-full object-cover rounded-xl"
              />
            ) : (
              <div className="text-center text-slate-400">
                <ImageIcon size={32} className="mx-auto mb-2" />
                Click to upload image
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageUpload}
            />
          </label>
        </div>

        {/* Action Button */}
        <button
          onClick={analyze}
          disabled={!imageBase64 || loading}
          className={`w-full py-4 rounded-xl text-white font-bold flex items-center justify-center gap-2 ${
            loading
              ? "bg-slate-300"
              : "bg-indigo-600 hover:bg-indigo-700"
          }`}
        >
          {loading ? <Loader2 className="animate-spin" /> : <Send size={18} />}
          {loading ? "Analyzing..." : "Analyze Inventory"}
        </button>

        {/* Summary */}
        <div className="bg-indigo-600 text-white p-6 rounded-xl shadow">
          <h3 className="uppercase text-sm opacity-80 mb-2">
            Analysis Summary
          </h3>
          <p className="text-lg whitespace-pre-line">{summary}</p>
        </div>
      </div>
    </div>
  );
}
