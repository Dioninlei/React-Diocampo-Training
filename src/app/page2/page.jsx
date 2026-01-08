import IPhoneLayout from '@/components/IPhoneLayout';

export default function Page2() {
    return (
        <IPhoneLayout showHamburger={true}>
            {/* Scrollable Content Container */}
            <div className="px-5 pt-4 space-y-6 pb-10">

                {/* Your cards and content stay exactly the same here */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h2 className="text-[32px] font-bold text-center py-4 text-black">
                        Start Check in
                    </h2>
                </div>

                {/* Actions & Stats Card */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">

                    {/* Action Buttons */}
                    <div className="space-y-3 mb-8">
                        {['Meeting Check-in', 'Logout', 'Synchronization Report'].map((label, idx) => (
                            <button
                                key={idx}
                                className="w-full py-3.5 bg-[#00C2E8] text-white font-bold rounded-2xl hover:brightness-95 active:scale-[0.98] transition-all"
                            >
                                {label}
                            </button>
                        ))}
                    </div>

                    {/* Records Table */}
                    <div className="space-y-4 px-1">
                        {[
                            { label: 'Records Downloaded', val1: '0' },
                            { label: 'Registered online', val1: '0' },
                            { label: 'Registered offline', val1: '0' },
                        ].map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center text-[14px]">
                                <span className="text-gray-400 font-medium">{item.label}</span>
                                <div className="flex gap-10">
                                    <span className="text-[#00C2E8] font-bold w-4 text-right">{item.val1}</span>
                                    <span className="font-bold text-black w-4 text-right">{item.val2}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </IPhoneLayout>
    );
}