import PricingCard from './PricingCard';

const Day1 = () => {
    const pricingCardDetails = [
        {
            tierText: 'Free',
            shortTierDescription: 'Perfect for small teams',
            primaryText: '$0',
            secondaryText: '/month',
            callToActionText: 'Start hiring',
            keyFeatureList: ["3 projects", "AI applicant screening", "AI Recruiter"],
            isMostPopular: false
        },
        {
            tierText: 'Professional',
            shortTierDescription: 'For growing teams',
            primaryText: '$15',
            secondaryText: '/month',
            callToActionText: 'Upgrade now',
            keyFeatureList: ["10 projects", "AI applicant screening", "AI Recruiter"],
            isMostPopular: true
        },
        {
            tierText: 'Enterprise',
            shortTierDescription: 'For large organizations',
            primaryText: 'Custom',
            secondaryText: '',
            callToActionText: 'Contact sales',
            keyFeatureList: ["Unlimited projects", "AI Applicant Screening", "Custom Skill Assessments", "Custom AI Recruiter"],
            isMostPopular: false
        }
    ]

    return (
        <div className="flex justify-between items-center w-full min-h-screen bg-[#F5F5F5]">
            <div className="flex flex-col w-[86%] gap-[45.98px] min-h-[81vh] mx-auto">
                <div className="flex flex-col items-center font-geist rounded-2xl">
                    <div className="font-semibold text-[48.93px] leading-[55.2px] tracking-[-4%]">Pricing plans</div>
                    <div className="font-medium text-[16.56px] leading-[25.7px] tracking-[-2%]">Choose the right plan for your needs.</div>
                </div>

                <div className='flex flex-row justify-center gap-[22.07px]'>
                    {pricingCardDetails && pricingCardDetails.map((value, idx)=>{
                        return <PricingCard key={idx} {...value}/>
                    })}
                </div>
            </div>
        </div>
    )
}

export default Day1