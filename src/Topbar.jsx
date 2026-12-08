export default function Topbar() {
    return (
        <div className="h-[52px] bg-[#0f1d3f] flex items-center gap-[10px] px-5">
            <h1 className="text-white text-[14px] font-semibold">Command Center</h1>
            <h2 className="text-[#9fb0d3] text-[12px] mb-[-2px]">{`${"/ Floor plan"}`}</h2>
        </div>
    );
};