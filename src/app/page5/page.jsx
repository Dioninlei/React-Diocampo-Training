import IPhoneLayout from '@/components/IPhoneLayout';

export default function Page5() {
    // Sample data based on your screenshot labels
    const people = [
        { id: 1, name: 'Records to Download', selected: true },
        { id: 2, name: 'Records Downloaded', selected: false },
        { id: 3, name: 'Records Downloaded', selected: false },
    ];

    return (
        <IPhoneLayout showBackButton={true} showHamburger={true}>
            <div className="px-6 pt-6 flex flex-col h-full">

                {/* Header Section */}
                <div className="mb-4">
                    <h1 className="text-[20px] font-bold text-black">
                        Select person for check in
                    </h1>
                    <p className="text-[#FF0000] italic text-[14px] mt-1">
                        Red means already checked in
                    </p>
                </div>

                {/* List Container */}
                <div className="flex-1 border border-gray-100 rounded-2xl bg-white shadow-sm overflow-hidden mb-4">
                    <div className="h-full overflow-y-auto custom-scrollbar">
                        {people.map((person) => (
                            <div
                                key={person.id}
                                className={`px-4 py-3 border-b border-gray-50 flex items-center transition-colors cursor-pointer ${person.selected ? 'bg-[#90E5FF]/40' : 'bg-white'
                                    }`}
                            >
                                <span className="text-black text-[16px] font-medium">
                                    {person.name}
                                </span>
                            </div>
                        ))}

                        {/* Empty space to simulate scroll length seen in screenshot */}
                        <div className="h-[400px]"></div>
                    </div>
                </div>

            </div>
        </IPhoneLayout>
    );
}