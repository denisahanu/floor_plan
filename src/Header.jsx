const TABS = ["Overview", "Edit layout"];

export default function Header({ tab, setTab, onSetup }) {
    return (
        <div className="flex flex-col gap-4 w-full border-b border-[#d1d5db]">
            <div className="flex flex-wrap justify-between items-center gap-3">
                <h1 className="text-black text-[24px] font-bold">Demo site</h1>
                <div className="flex flex-wrap gap-2">
                    <button 
                        className="text-[14px] text-[#111827] font-semibold bg-white border-[1px] border-[#d1d5db] rounded-sm px-3 py-2 cursor-pointer"
                        onClick={onSetup}
                    >
                        Floor setup
                    </button>
                    <button className="text-[14px] text-[#1f5fc1] font-semibold bg-white border-[1px] border-[#1f5fc1] rounded-sm px-3 py-2">
                        Calibrate AVGs
                    </button>
                    <button className="text-[14px] text-white font-semibold bg-[#1f5fc1] border-[1px] border-[#1f5fc1] rounded-sm px-3 py-2">
                        Save
                    </button>
                </div>
            </div>
            <div className="flex">
                {TABS.map((t) => (
                    <button
                        key={t}
                        onClick={() => setTab(t)}
                        className={`text-[14px] py-[8px] px-[16px] rounded-t-sm font-semibold cursor-pointer
                            ${tab === t ? "bg-[#1f5fc1] text-white" : "text-[#6b7280]"}`}
                    >
                        {t}
                    </button>
                ))}
            </div>
        </div>
    );
};