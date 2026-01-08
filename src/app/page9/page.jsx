import IPhoneLayout from '@/components/IPhoneLayout';

export default function Page9() {
    // Generate empty rows for the table visualization
    const tableRows = Array.from({ length: 12 });

    return (
        <IPhoneLayout showBackButton={true} showHamburger={false}>
            <div className="px-6 pt-4 flex flex-col h-full pb-10">

                {/* Header Section */}
                <div className="text-center mb-2">
                    <h1 className="text-[20px] font-bold text-black">
                        Synchronization Report
                    </h1>
                </div>

                {/* Meeting Title */}
                <div className="mb-4">
                    <p className="text-[#9E9E9E] text-[15px] font-medium">
                        Meeting: URCP Central Committee
                    </p>
                </div>

                {/* Report Table Container */}
                <div className="flex-1 bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden flex flex-col mb-8">

                    {/* Table Header - Borders changed to white/40 for better contrast */}
                    <div className="h-10 bg-[#00C2E8] w-full flex shrink-0">
                        <div className="flex-1 border-r border-white/40"></div>
                        <div className="w-16 border-r border-white/40"></div>
                        <div className="w-16"></div>
                    </div>

                    {/* Table Body */}
                    <div className="flex-1 overflow-y-auto">
                        {tableRows.map((_, idx) => (
                            <div
                                key={idx}
                                className={`h-10 flex border-b border-gray-100 ${idx % 2 === 0 ? 'bg-white' : 'bg-[#E0F7FF]'
                                    }`}
                            >
                                {/* Column Borders changed from /10 to solid #00C2E8 for maximum visibility */}
                                <div className="flex-1 border-r border-[#00C2E8]"></div>
                                <div className="w-16 border-r border-[#00C2E8]"></div>
                                <div className="w-16"></div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Action Button */}
                <div className="flex justify-center shrink-0">
                    <button className="w-[240px] h-[54px] bg-[#00C2E8] text-white text-[16px] font-bold rounded-full shadow-md active:scale-95 transition-transform">
                        Return to Menu
                    </button>
                </div>

            </div>
        </IPhoneLayout>
    );
}