import IPhoneLayout from '@/components/IPhoneLayout';

export default function Page12() {
    return (
        <IPhoneLayout showBackButton={false} showHamburger={false}>
            <div className="flex flex-col h-full bg-white">

                {/* Scrollable Content Area 
                   'overflow-y-auto' enables scrolling
                   'touch-auto' ensures native mobile touch-drag behavior
                */}
                <div className="flex-1 overflow-y-auto touch-auto px-10 pt-10 scroll-smooth">

                    <div className="space-y-8 pb-10">
                        {/* Section 1 */}
                        <div className="space-y-2">
                            <h2 className="text-[#9E9E9E] text-[16px] font-bold">
                                Enter Authorization Code
                            </h2>
                            <p className="text-[#9E9E9E] text-[15px] leading-relaxed">
                                The voting function requires each voter to be issued a unique
                                authorization code before the meeting. The meeting chair should
                                obtain the Authorization Codes before the meeting. Information on
                                VoterClick authorizations codes can be found at http://cerenimbus.com.
                                A valid Authorization Code must be entered first, or no other menu
                                options will work.
                            </p>
                        </div>

                        {/* Section 2 */}
                        <div className="space-y-2">
                            <h2 className="text-[#9E9E9E] text-[16px] font-bold">
                                Get Ballot and Vote
                            </h2>
                            <p className="text-[#9E9E9E] text-[15px] leading-relaxed">
                                Votes will be verbally announced by the meeting chair. When the
                                chair announces that balloting is open, tap on this to obtain the
                                current ballot and place your vote. The vote screen will tell the voter
                                how many of the options to select.
                            </p>
                        </div>

                        {/* Section 3 (Duplicate for scroll testing) */}
                        <div className="space-y-2">
                            <h2 className="text-[#9E9E9E] text-[16px] font-bold">
                                Get Ballot and Vote
                            </h2>
                            <p className="text-[#9E9E9E] text-[15px] leading-relaxed">
                                Votes will be verbally announced by the meeting chair. When the
                                chair announces that balloting is open, tap on this to obtain the
                                current ballot and place your vote. The vote screen will tell the voter
                                how many of the options to select.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Sticky Footer for the Close Button */}
                <div className="bg-white px-10 py-6 border-t border-gray-50 flex justify-center">
                    <button className="w-[220px] h-[58px] bg-[#00C2E8] text-white text-[18px] font-bold rounded-full shadow-md active:scale-95 transition-transform">
                        Close
                    </button>
                </div>

            </div>
        </IPhoneLayout>
    );
}