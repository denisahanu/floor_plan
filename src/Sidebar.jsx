export default function Sidebar() {
    return (
        <div className="bg-[#1b2b52] w-[220px] py-2 px-[10px] shrink-0">
            <div className="flex flex-col justify-start items-start text-[#dbe3f4] text-[14px]">
                <p className="text-[#9fb0d3] text-[12px] tracking-wider uppercase font-semibold p-2">Lines</p>
                <button className="flex justify-between items-center w-full focus:bg-[#1f5fc1] rounded-md text-left p-2 cursor-pointer hover:bg-[rgba(255,255,255,.08)]">
                    <p>All lines</p>
                    <span className="text-[12px]">5</span>
                </button>
                <button className="flex justify-between items-center w-full focus:bg-[#1f5fc1] rounded-md text-left p-2 cursor-pointer hover:bg-[rgba(255,255,255,.08)]">
                    <p>Line 01</p>
                    <span>3</span>
                </button>
                <button className="flex justify-between items-center w-full focus:bg-[#1f5fc1] rounded-md text-left p-2 cursor-pointer hover:bg-[rgba(255,255,255,.08)]">
                    <p>Line 02</p>
                    <span>2</span>
                </button>
                <button className="w-full border border-dashed border-[#5b6b92] rounded-mds 
                    p-1 text-[14px] hover:text-white hover:border-white cursor-pointer mt-1">
                    <p>+ Add line</p>
                </button>
            </div>
        </div >
    );
};