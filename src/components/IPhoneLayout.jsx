// src/components/IPhoneLayout.jsx
export default function IPhoneLayout({ children, showBackButton = true, showHamburger = false }) {
    return (
        <div className="flex items-center justify-center min-h-screen bg-slate-200 font-sans">
            {/* iPhone 16 Container */}
            <div className="relative bg-white w-[393px] h-[852px] rounded-[55px] shadow-2xl overflow-hidden border-[10px] border-[#1f1f1f] flex flex-col">

                {/* Hardware: Dynamic Island */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[120px] h-9 bg-black rounded-[20px] z-50"></div>

                {/* Status Bar - Text and Icons set to Black */}
                <div className="w-full h-12 flex justify-between items-center px-8 shrink-0 z-40">
                    <span className="font-semibold text-[15px] text-black">9:41</span>
                    <div className="flex gap-1.5 items-center">
                        {/* Battery/Signal Icon logic */}
                        <div className="flex gap-[2px] items-end h-3">
                            <div className="w-[3px] h-1.5 bg-black rounded-sm"></div>
                            <div className="w-[3px] h-2 bg-black rounded-sm"></div>
                            <div className="w-[3px] h-2.5 bg-black rounded-sm"></div>
                            <div className="w-[3px] h-3 bg-black rounded-sm"></div>
                        </div>
                        <span className="text-[12px] font-bold text-black">5G</span>
                    </div>
                </div>

                {/* Header Navigation */}
                <div className="px-6 py-2 h-10 flex justify-between items-center">
                    {showBackButton ? (
                        <button className="text-[#00C2E8] text-[17px] font-medium hover:opacity-70 transition-opacity">
                            Back
                        </button>
                    ) : <div />}

                    {showHamburger && (
                        <button className="flex flex-col gap-[4px] w-6 group p-1">
                            <div className="h-[2.5px] w-full bg-black rounded-full"></div>
                            <div className="h-[2.5px] w-full bg-black rounded-full"></div>
                            <div className="h-[2.5px] w-full bg-black rounded-full"></div>
                        </button>
                    )}
                </div>

                {/* Page Content */}
                <div className="flex-1 overflow-y-auto">
                    {children}
                </div>

                {/* Home Indicator */}
                <div className="h-8 w-full flex items-end justify-center pb-2 bg-white">
                    <div className="w-[134px] h-[5px] bg-black rounded-full"></div>
                </div>
            </div>
        </div>
    );
}