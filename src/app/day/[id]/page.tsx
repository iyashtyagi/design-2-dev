import dayComponents from "@/components/day-1";
import { notFound } from "next/navigation";

type Params = {
    params: Promise<{ id: string }>; // 👈 params is a Promise now
};

export default async function DayPage({ params } : Params) {
    const { id } = await params;
    const DayComponent = dayComponents[id];

    if(!DayComponent){
        return notFound();
    }

    return <DayComponent />
}