import IPhoneLayout from '@/components/IPhoneLayout';

export default function Page8() {
    return (
        <IPhoneLayout showBackButton={true} showHamburger={false}>
            <div className="px-7 pt-10 flex flex-col h-full">

                {/* Meeting Header */}
                <div className="mb-12">
                    <p className="text-black font-bold text-[18px]">Meeting :</p>
                </div>

                {/* Search Section */}
                <div className="flex flex-col items-center">
                    <h1 className="text-[22px] font-bold text-black mb-6">
                        Meeting Check-in
                    </h1>

                    <p className="text-[#9E9E9E] text-[15px] font-medium mb-4">
                        Enter 3-5 letters of Last Name
                    </p>

                    <input
                        type="text"
                        className="w-full h-[54px] bg-[#F3F3F3] rounded-xl px-5 border border-gray-100 outline-none focus:border-[#00C2E8] mb-8"
                    />

                    <button className="w-[220px] h-[58px] bg-[#00C2E8] text-white text-[18px] font-bold rounded-full shadow-md active:scale-95 transition-transform mb-16">
                        Find
                    </button>
                </div>

                {/* Bottom Stats Section */}
                <div className="space-y-4">
                    <div className="flex justify-between items-center max-w-[240px]">
                        <span className="text-[#9E9E9E] text-[17px] font-medium">Records Downloaded</span>
                        <span className="text-[#00C2E8] font-bold text-[17px]">0</span>
                    </div>
                    <div className="flex justify-between items-center max-w-[240px]">
                        <span className="text-[#9E9E9E] text-[17px] font-medium">Records Registered</span>
                        <span className="text-[#00C2E8] font-bold text-[17px]">0</span>
                    </div>
                </div>

            </div>
        </IPhoneLayout>
    );
}