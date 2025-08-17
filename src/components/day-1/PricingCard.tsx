import Button from "./CustomButton";

interface PrincingCardInput {
    tierText: string;
    shortTierDescription: string;
    primaryText: string;
    secondaryText: string;
    callToActionText: string;
    keyFeatureList: string[];
    isMostPopular?: boolean;
}

const PricingCard = ({tierText, shortTierDescription, primaryText, secondaryText, callToActionText, keyFeatureList, isMostPopular= false}: PrincingCardInput) => {

    return (
        <div className="w-[353.1px] h-[540px] rounded-[38.62px] bg-[#FFFFFF]">
            <div className="flex flex-col gap-[30.34px] h-[329.56px] p-[13.79px] rounded-[39px] shadow-[0px_41.3793px_54.5287px_rgba(0,0,0,0.12),0px_7.40951px_7.40951px_rgba(11,32,103,0.03),0px_1.0585px_2.117px_rgba(11,32,103,0.1)]">
                <div className="h-[210.25px]">
                    <div className="flex flex-col gap-[25.75px]">
                        <div className="relative flex flex-col rounded-[27.59px] bg-[#EFEFEF] h-[166.51px] p-[18.39px] gap-[47.01px]">
                           {isMostPopular && <div className="absolute inset-0 rounded-[27.59px] bg-gradient-to-r from-[#C145FF] to-[#1FDDF2] opacity-15 z-0"></div>}
                            <div className="flex items-center rounded-[91.95px] bg-[#FFFFFF] px-[18.39px] py-[7.36px] font-inter font-bold text-[14.71px] w-fit h-[32.71px]">{tierText}</div>
                            <div className="flex items-center font-giest font-semibold">
                                <div>
                                    <span className="text-[40.46px] tracking-[1000%]">{primaryText}</span>
                                    <span className="text-[21.92px] tracking-[-2%]">{secondaryText}</span>
                                </div>
                            </div>
                        </div>
                        <div className="pl-[11.03px]">
                            <span className="font-inter font-medium text-[16.55px] leading-[110%]">{shortTierDescription}</span>
                        </div>
                    </div>
                </div>
                <Button>{callToActionText}</Button>
            </div>
            <div className="flex flex-col py-[44.14px] px-[22.07px] font-inter font-medium">
                {keyFeatureList && keyFeatureList.map((feature, idx)=> {
                    return (
                        <div key={idx} className={`flex flex-row items-center gap-[9.2px] ${idx != 0 ? "mt-[22.07px]" : ""}`}>
                            <div className="text-[#D9D9D9]">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="size-4">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                                </svg>
                            </div>
                            <span className="leading-[110%]">{feature}</span>
                        </div>
                    )
                })}
                
            </div>
        </div>
    )
}

export default PricingCard;