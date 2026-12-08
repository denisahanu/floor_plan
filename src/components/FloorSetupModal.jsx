import { useState, useEffect } from "react";

const GRID = 20;  // dimensiunea unei celule din grila
const snap = (v) => Math.round(v / GRID) * GRID;  // calculeaza pixelii pt a alinia corect echipamentele

export default function FloorSetupModal({ site, onSave, onClose }) {
    const [name, setName] = useState(site.name);
    const [width, setWidth] = useState(String(site.w));
    const [height, setHeight] = useState(String(site.h));
    const [img, setImg] = useState(site.img || "");
    const [imgInfo, setImgInfo] = useState(site.img ? "An image is set." : "No image.");

    // eventlistener pt tasta esc
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [onClose]);

    const handleFile = (e) => {
        const file = e.target.files[0];   // e.target = input fisier, files = lista fisiere selectate, [0] = primul fisier
        if (!file) return;

        const reader = new FileReader();    // citire fisier
        reader.onload = () => {
            const im = new Image();     // incarcare in image pt a afla dimensiunile
            im.onload = () => {
                const k = Math.min(1, 1600 / Math.max(im.width, im.height));
                const canvas = document.createElement("canvas");
                canvas.width = im.width * k;
                canvas.height = im.height * k;
                canvas.getContext("2d").drawImage(im, 0, 0, canvas.width, canvas.height);

                setImg(canvas.toDataURL("image/jpeg", 0.75));
                setHeight(String(snap((Number(width) * canvas.height) / canvas.width)));
                setImgInfo("Image ready. Height adjusted to match.");
            };
            im.src = reader.result;
        };
        reader.readAsDataURL(file);
    };

    const handleDeleteImage = () => {
        setImg("");
        setImgInfo("Image will be deleted on save.");
    }

    const handleSave = () => {
        onSave({
            ...site,
            name: name.trim() || "Floor plan",   // sir gol => "Floor plan"
            w: Math.max(400, snap(Number(width) || 1280)),    // nr invalid sau gol => 1280
            h: Math.max(300, snap(Number(height) || 680)),
            img,
        });
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(17,24,39,0.4)]"
            onClick={onClose}
        >
            <div
                className="w-[min(440px,92vw)] max-h-[92vh] overflow-auto bg-white rounded-lg shadow-[0_10px_30px_rgba(0,0,0,0.2)]"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between">
                    <h2 className="text-[18px] font-bold text-black">Floor setup</h2>
                    <button
                        className="text-[22px] text-black cursor-pointer"
                        onClick={onClose}
                    >
                        ×
                    </button>
                </div>
                <div className="flex flex-col gap-3 px-5 py-4">
                    <div>
                        <label>Site name</label>
                        <input
                            type="text"
                            className=""
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-3">
                        <div className="flex-1">
                            <label className="uppercase">Width (px)</label>
                            <input 
                                type="number"
                                step="10"
                                min="400"
                                className=""
                                value={width}
                                onChange={(e) => setWidth(e.target.value)}
                            />
                        </div>
                        <div className="flex-1">
                            <label className="uppercase">Height (px)</label>
                            <input 
                                type="number"
                                step="10"
                                min="300"
                                className=""
                                value={height}
                                onChange={(e) => setHeight(e.target.value)}
                            />
                        </div>
                    </div>
                    <div>
                        <label className="uppercase">Floor plan image (optional)</label>
                        <input 
                            type="file"
                            className=""
                            accept="image/*"
                            onChange={handleFile}
                        />
                        <p>{imgInfo}</p>
                    </div>
                </div>
                <div className="flex">
                    <button
                        className=""
                        onClick={handleDeleteImage}
                    >
                        Delete image
                    </button>
                    <button
                        className=""
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    <button
                        className=""
                        onClick={handleSave}
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    )
}