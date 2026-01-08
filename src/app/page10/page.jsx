import IPhoneLayout from '@/components/IPhoneLayout';

export default function Page10() {
    return (
        <IPhoneLayout showBackButton={false} showHamburger={false}>
            <div className="flex flex-col h-full px-10 pt-20 pb-10">

                {/* Information Content Section */}
                <div className="flex-1 flex flex-col justify-center space-y-8">

                    {/* Top Paragraph */}
                    <div className="space-y-1">
                        <p className="text-[#9E9E9E] text-[15px] leading-relaxed">
                            This mobile application is a product of
                            Cerenimbus Inc., a software
                            development outsource company.
                        </p>
                        <p className="text-[#9E9E9E] text-[15px]">
                            Please visit our web site
                        </p>
                        <p className="text-[#9E9E9E] text-[15px]">
                            http://Cerenimbus.com
                        </p>
                    </div>

                    {/* Middle Paragraph */}
                    <p className="text-[#9E9E9E] text-[15px] leading-relaxed">
                        For information on using this mobile
                        application for electronic voting at your
                        next meeting, or for software
                        development of your mobile application
                        or website, email info@cerenimbus.com
                    </p>

                    {/* Version Number */}
                    <p className="text-[#9E9E9E] text-[15px] font-medium">
                        Version: 2023-08-13-1
                    </p>
                </div>

                {/* Close Button */}
                <div className="flex justify-center pt-10">
                    <button className="w-[220px] h-[58px] bg-[#00C2E8] text-white text-[18px] font-bold rounded-full shadow-md active:scale-95 transition-transform">
                        Close
                    </button>
                </div>

            </div>
        </IPhoneLayout>
    );
}