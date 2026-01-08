import IPhoneLayout from '@/components/IPhoneLayout';

export default function Page3() {
    return (
        <IPhoneLayout showHamburger={true}>
            {/* Background Overlay (Dimmed effect) */}
            <div className="relative h-full w-full bg-gray-300/50">

                {/* Main Content */}
                <div className="px-7 pt-10">
                    <h1 className="text-[26px] font-bold text-black mb-10">
                        Download for Offline Check-in
                    </h1>

                    {/* Stats Section */}
                    <div className="space-y-4 mb-10">
                        <div className="flex justify-between items-center text-[17px]">
                            <span className="text-gray-400 font-medium">Records to Download</span>
                            <span className="text-[#00C2E8] font-bold">0</span>
                        </div>
                        <div className="flex justify-between items-center text-[17px]">
                            <span className="text-gray-400 font-medium">Records Downloaded</span>
                            <span className="text-[#00C2E8] font-bold">0</span>
                        </div>
                    </div>
                </div>

                {/* The Modal / Alert Box */}
                <div className="absolute inset-0 flex items-center justify-center px-10">
                    <div className="bg-white w-full rounded-sm shadow-xl flex flex-col items-center py-10">
                        <span className="text-gray-400 text-2xl mb-2">0</span>
                        <span className="text-[#00C2E8] text-lg font-medium">Records Downloaded</span>
                    </div>
                </div>

                {/* Cancel Button at bottom */}
                <div className="absolute bottom-10 w-full px-7">
                    <button className="w-full h-[58px] bg-[#00C2E8] text-white text-[18px] font-bold rounded-full shadow-md">
                        Cancel
                    </button>
                </div>

            </div>
        </IPhoneLayout>
    );
}