const FILTERS = [
    {label: "Show", options: ["Equipment and AGVs", "Equipment", "AVGs"]},
    {label: "Line", options: ["All", "Line 01", "Line 02"]},
    {label: "Equipment status", options: ["All", "Running", "Warning", "Stopped", "Offline"]}
]

export default function FilterBar({ editMode, onAddEquipment }) {
    return (
        <div className="flex justify-between items-center">
            <div className="flex flex-wrap items-end gap-4">
                {FILTERS.map((f) => (
                    <div
                        key={f.label}
                        className="flex flex-col justify-start items-start gap-1">
                        <p className="uppercase text-[12px] text-[#6b7280] font-semibold ml-1">{f.label}</p>
                        <select className="bg-white border border-[#d1d5db] rounded-sm px-3 py-2 text-[14px]
                        focus:outline-[2px] focus:outline-[#1f5fc1] focus:outline-offset-[-1px]">
                            {f.options.map((o) => (
                                <option key={o}>
                                    {o}
                                </option>
                            ))}
                        </select>
                    </div>
                ))}
                <div className="flex flex-col justify-start items-start gap-1">
                    <p className="uppercase text-[12px] text-[#6b7280] font-semibold ml-1">Search</p>
                    <input 
                        className="h-[32px] bg-white border border-[#d1d5db] text-black placeholder:text-[#757575] rounded-sm px-3 py-[18px]
                        focus:outline-[2px] focus:outline-[#1f5fc1] focus:outline-offset-[-1px]"
                        placeholder="Name, unit ID or AGV ID"
                    />
                </div>
            </div>
            {editMode && (
                <button
                    className="text-[14px] text-[#1f5fc1] font-semibold bg-white border-[1px] border-[#1f5fc1] rounded-sm px-3 py-2 cursor-pointer"
                    onClick={onAddEquipment}
                >
                    + Add equipment
                </button>
            )}
        </div>
    );
};