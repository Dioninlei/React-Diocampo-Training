import IPhoneLayout from '@/components/IPhoneLayout';

export default function Page4() {
    return (
        <IPhoneLayout showBackButton={true} showHamburger={true}>
            {/* Background Container */}
            <div className="relative h-full w-full flex flex-col">

                {/* Main Content */}
                <div className="px-7 pt-10">
                    <h1 className="text-[26px] font-bold text-black mb-10">
                        Download for Offline Check-in
                    </h1>

                    {/* Stats Section */}
                    <div className="space-y-4">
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

                {/* Return Menu Button - Vertically Centered */}
                <div className="flex-1 flex items-center justify-center px-7">
                    <button className="w-full h-[58px] bg-[#00C2E8] text-white text-[16px] font-bold rounded-full shadow-md active:scale-95 transition-transform">
                        Download complete - Return to Menu
                    </button>
                </div>

            </div>
        </IPhoneLayout>
    );
}