const CustomButton = ({ children }: { children: string }) => {
    return (
        <button
            className="flex justify-center items-center
                w-[318px] h-[54px]
                px-[20.23px] py-[16.55px] 
                gap-[4.34px]
                bg-[#1A1A1A] 
                rounded-[31.26px]
                hover:cursor-pointer
                shadow-[0px_7.41px_7.41px_rgba(0,0,0,0.25),0px_1.06px_2.12px_#000000,inset_0px_1.98px_0.66px_rgba(255,245,245,0.18),inset_0px_9.22px_17.06px_rgba(255,255,255,0.25),inset_0px_-7.2px_2.79px_#202220]"
        >
            <span className="
                font-inter font-medium 
                text-[16.55px] leading-[20px] 
                tracking-[-0.02em] 
                text-[#FFFFFF]/91
                ">{children}
            </span>
        </button>
    )
}

export default CustomButton;