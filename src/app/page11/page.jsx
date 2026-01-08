import IPhoneLayout from '@/components/IPhoneLayout';

export default function Page11() {
    return (
        <IPhoneLayout showBackButton={true} showHamburger={false}>
            <div className="px-8 pt-8 flex flex-col h-full pb-10">

                {/* Form Fields Section */}
                <div className="space-y-6">
                    {/* Name Input */}
                    <div className="flex items-center">
                        <label className="text-black font-bold text-[16px] w-20">Name</label>
                        <input
                            type="text"
                            className="flex-1 h-11 bg-[#F9F9F9] border-2 border-[#D1D1D1] rounded-lg px-3 outline-none focus:border-[#00C2E8] transition-colors"
                        />
                    </div>

                    {/* Email Input */}
                    <div className="flex items-center">
                        <label className="text-black font-bold text-[16px] w-20">Email</label>
                        <input
                            type="email"
                            className="flex-1 h-11 bg-[#F9F9F9] border-2 border-[#D1D1D1] rounded-lg px-3 outline-none focus:border-[#00C2E8]"
                        />
                    </div>

                    {/* Phone Input */}
                    <div className="flex items-center border-b border-gray-100 pb-6">
                        <label className="text-black font-bold text-[16px] w-20">Phone</label>
                        <input
                            type="tel"
                            className="flex-1 h-11 bg-[#F9F9F9] border-2 border-[#D1D1D1] rounded-lg px-3 outline-none focus:border-[#00C2E8]"
                        />
                    </div>

                    {/* Checkboxes Section */}
                    <div className="space-y-4 pt-2">
                        <label className="flex items-center gap-3 cursor-pointer group">
                            <div className="w-6 h-6 border-2 border-black rounded flex items-center justify-center group-active:bg-gray-100">
                                {/* Visual checkmark placeholder */}
                            </div>
                            <span className="text-black font-medium text-[15px]">I would like a response</span>
                        </label>

                        <label className="flex items-center gap-3 cursor-pointer group border-b border-gray-100 pb-6">
                            <div className="w-6 h-6 border-2 border-black rounded flex items-center justify-center group-active:bg-gray-100">
                            </div>
                            <span className="text-black font-medium text-[15px]">Email me about updates</span>
                        </label>
                    </div>

                    {/* Comment Section */}
                    <div className="space-y-2">
                        <label className="text-black font-bold text-[16px] block">Comment:</label>
                        <textarea
                            rows="5"
                            className="w-full bg-[#F9F9F9] border-2 border-[#D1D1D1] rounded-xl p-4 outline-none focus:border-[#00C2E8] resize-none"
                        ></textarea>
                    </div>
                </div>

                {/* Register Action Button */}
                <div className="flex-1 flex items-center justify-center pt-8">
                    <button className="w-full h-[60px] bg-[#00C2E8] text-white text-[18px] font-bold rounded-full shadow-lg active:scale-95 transition-transform">
                        Register
                    </button>
                </div>

            </div>
        </IPhoneLayout>
    );
}