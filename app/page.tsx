import Hero from "@/components/home/Hero";
import WhatWeServe from "@/components/home/WhatWeServe";
import WhyUs from "@/components/home/WhyUs";
import MenuPreview from "@/components/home/MenuPreview";
import BulkCTA from "@/components/home/BulkCTA";
import Location from "@/components/home/Location";
import Footer from "@/components/layout/Footer";

export default function Home() {
    return (
        <main>
            <Hero />
            <WhatWeServe />
            <WhyUs />
            <MenuPreview />
            <BulkCTA />
            <Location />
            <Footer />
        </main>
    );
}
