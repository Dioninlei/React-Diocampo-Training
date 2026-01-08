import IPhoneLayout from '@/components/IPhoneLayout';

export default function Page1() {
    return (
        <IPhoneLayout>
            <div className="px-7 pt-10">
                <h1 className="text-[32px] font-bold text-black text-center leading-[1.2] mb-10">
                    Manage meeting check in
                </h1>
                <div className="space-y-4">
                    <input type="text" placeholder="Enter meeting code" className="w-full h-[58px] bg-[#F4F4F4] rounded-xl px-5 outline-none focus:ring-2 focus:ring-[#00C2E8]/20 text-black" />
                    <input type="text" placeholder="Username" className="w-full h-[58px] bg-[#F4F4F4] rounded-xl px-5 outline-none focus:ring-2 focus:ring-[#00C2E8]/20 text-black" />
                    <button className="w-full h-[58px] bg-[#00C2E8] text-white text-[18px] font-bold rounded-full mt-2">Submit</button>
                </div>
            </div>
        </IPhoneLayout>
    );
}