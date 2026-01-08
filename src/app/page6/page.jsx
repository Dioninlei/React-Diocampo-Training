import IPhoneLayout from '@/components/IPhoneLayout';

export default function Page6() {
    return (
        <IPhoneLayout showBackButton={true}>
            <div className="px-6 pt-4 pb-10 flex flex-col items-center">

                {/* Main Instruction */}
                <h1 className="text-[22px] font-bold text-black text-center leading-tight mb-8 px-4">
                    Please edit your contact information as needed
                </h1>

                <div className="w-full space-y-5">
                    {/* Top Section: Name & Address */}
                    <div className="flex items-center gap-3">
                        <label className="text-black font-bold text-[15px] w-20">Name:</label>
                        <input type="text" className="flex-1 h-10 bg-[#F3F3F3] rounded-lg px-3 border border-gray-200 outline-none focus:border-[#00C2E8]" />
                    </div>

                    <div className="flex items-center gap-3">
                        <label className="text-black font-bold text-[15px] w-20">Address:</label>
                        <input type="text" className="flex-1 h-10 bg-[#F3F3F3] rounded-lg px-3 border border-gray-200 outline-none focus:border-[#00C2E8]" />
                    </div>

                    <div className="text-center py-2">
                        <span className="text-black font-medium text-[16px]">Group</span>
                    </div>

                    {/* Form Fields Section */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <label className="text-black font-bold text-[14px] w-32">Preferred Name</label>
                            <input type="text" className="flex-1 h-10 bg-[#F3F3F3] rounded-lg px-3 outline-none" />
                        </div>

                        {/* Cell Phone with Red Precinct Label Aligned to Input Start */}
                        <div>
                            <div className="flex items-center gap-3">
                                <label className="text-black font-bold text-[14px] w-32">Cell Phone</label>
                                <input type="text" className="flex-1 h-10 bg-[#F3F3F3] rounded-lg px-3 outline-none focus:ring-1 focus:ring-[#00C2E8]" />
                            </div>
                            <p className="text-[#FF0000] text-[11px] ml-[80px] mt-1 font-medium leading-tight">
                                Precinct: 25SQ04- House: 65- Senate: 26
                            </p>
                        </div>

                        {/* Email with Red Precinct Label Aligned to Input Start */}
                        <div>
                            <div className="flex items-center gap-3">
                                <label className="text-black font-bold text-[14px] w-32">Email</label>
                                <input type="text" className="flex-1 h-10 bg-[#F3F3F3] rounded-lg px-3 outline-none focus:ring-1 focus:ring-[#00C2E8]" />
                            </div>
                            <p className="text-[#FF0000] text-[11px] ml-[80px] mt-1 font-medium leading-tight">
                                Precinct: 25SQ04- House: 65- Senate: 26
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            <label className="text-black font-bold text-[14px] w-32">Password</label>
                            <input type="password" placeholder="••••••••" className="flex-1 h-10 bg-[#F3F3F3] rounded-lg px-3 outline-none" />
                        </div>

                        <div className="flex items-center gap-3">
                            <label className="text-black font-bold text-[14px] w-32 leading-tight">Re-enter password</label>
                            <input type="password" placeholder="••••••••" className="flex-1 h-10 bg-[#F3F3F3] rounded-lg px-3 outline-none" />
                        </div>
                    </div>

                    {/* Register Button */}
                    <div className="pt-6">
                        <button className="w-full h-[58px] bg-[#00C2E8] text-white text-[18px] font-bold rounded-full shadow-md active:scale-95 transition-transform">
                            Register
                        </button>
                    </div>
                </div>
            </div>
        </IPhoneLayout>
    );
}