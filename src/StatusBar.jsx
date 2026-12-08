export default function StatusBar() {
    return (
        <div className="flex flex-wrap items-end gap-10">
            <div className="flex justify-center items-center gap-2 text-[12px]">
                <p className="uppercase text-[#6b7280] font-semibold">Equipment</p>
                <div className="flex justify-center items-center gap-2 bg-[#dcfce7] text-[#15803d] font-semibold
                py-[2px] px-[10px] rounded-2xl">
                    <span>✓</span>
                    <p>Running</p>
                    <span>2</span>
                </div>
                <div className="flex justify-center items-center gap-2 bg-[#fef3c7] text-[#a16207] font-semibold
                py-[2px] px-[10px] rounded-2xl">
                    <span>⚠︎</span>
                    <p>Warning</p>
                    <span>2</span>
                </div>
                <div className="flex justify-center items-center gap-2 bg-[#fee2e2] text-[#b91c1c] font-semibold
                py-[2px] px-[10px] rounded-2xl">
                    <span>▲</span>
                    <p>Stopped</p>
                    <span>2</span>
                </div>
                <div className="flex justify-center items-center gap-2 bg-[#f3f4f6] text-[#4b5563] font-semibold
                py-[2px] px-[10px] rounded-2xl">
                    <span>○</span>
                    <p>Offline</p>
                    <span>2</span>
                </div>
            </div>
            <div className="flex justify-center items-center gap-2 text-[12px]">
                <p className="uppercase text-[#6b7280] font-semibold">AGVS</p>
                <div className="flex justify-center items-center gap-2 bg-[#dcfce7] text-[#15803d] font-semibold
                py-[2px] px-[10px] rounded-2xl">
                    <span>→</span>
                    <p>Moving</p>
                    <span>2</span>
                </div>
                <div className="flex justify-center items-center gap-2 bg-[#dcfce7] text-[#15803d] font-semibold
                py-[2px] px-[10px] rounded-2xl hidden">
                    <span>→</span>
                    <p>Idle</p>
                    <span>2</span>
                </div>
                <div className="flex justify-center items-center gap-2 bg-[#fef3c7] text-[#a16207] font-semibold
                py-[2px] px-[10px] rounded-2xl">
                    <span>⚡︎</span>
                    <p>Charging</p>
                    <span>2</span>
                </div>
                <div className="flex justify-center items-center gap-2 bg-[#fee2e2] text-[#b91c1c] font-semibold
                py-[2px] px-[10px] rounded-2xl hidden">
                    <span>▲</span>
                    <p>Error</p>
                    <span>2</span>
                </div>
                <div className="flex justify-center items-center gap-2 bg-[#f3f4f6] text-[#4b5563] font-semibold
                py-[2px] px-[10px] rounded-2xl hidden">
                    <span>○</span>
                    <p>Offline</p>
                    <span>2</span>
                </div>
            </div>
        </div>
    );
};