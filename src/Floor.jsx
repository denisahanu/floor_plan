export default function Floor({site, editMode, children}) {
    return (
        <div 
            className="relative max-w-full overflow-x-auto rounded-lg bg-white border border-[#d1d5db]"
            style={{
                width: "2280px",
                height: "680px",
                backgroundImage: editMode ? "linear-gradient(#eef0f3 1px, transparent 1px), linear-gradient(90deg, #eef0f3 1px, transparent 1px)" : "none",
                backgroundSize: "20px 20px",
                cursor: editMode ? "crosshair" : "default",
            }}    
        >
            {children}
        </div>
    );
};