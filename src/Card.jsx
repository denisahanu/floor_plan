export default function Card() {
    return (
        <div className="w-[150px] h-[100px] bg-[#dcfce7] text-[#15803d] border border-[#15803d]
            flex flex-col justify-center items-start p-3 gap-[5px] rounded-lg">
            <div className="flex justify-start items-center gap-1 text-[12px]">
                <span>✓</span>
                <p>Running</p>
            </div>
            <p className="text-black text-[16px] font-semibold">Unwinder</p>
            <div className="flex justify-start items-center gap-1 text-[12px] text-gray-700">
                <p>L01-UNW-01</p>
                <span>·</span>
                <span>Line 01</span>
            </div>
        </div>
    );
};