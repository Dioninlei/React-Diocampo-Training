import IPhoneLayout from '@/components/IPhoneLayout';

export default function Page7() {
    return (
        <IPhoneLayout showBackButton={true} showHamburger={false}>
            <div className="flex flex-col h-full px-10 pt-20">

                {/* Message Container */}
                <div className="flex-1 flex flex-col items-center justify-center text-center">
                    <h1 className="text-[22px] font-bold text-black mb-4">
                        All fields are required.
                    </h1>

                    <p className="text-[#D1D1D1] text-[15px] font-medium leading-relaxed max-w-[280px]">
                        The voter registration form must be submitted
                        to the country clerk
                        according to the instructions of the leaders.
                    </p>
                </div>

                {/* Bottom Action Button */}
                <div className="pb-20">
                    <button className="w-full h-[58px] bg-[#00C2E8] text-white text-[18px] font-bold rounded-full shadow-md active:scale-95 transition-transform">
                        Done
                    </button>
                </div>

            </div>
        </IPhoneLayout>
    );
}