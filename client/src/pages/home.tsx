import { MobileLayout } from "@/components/layout/MobileLayout";
import { StatusCard } from "@/components/dashboard/StatusCard";
import { ContentCards } from "@/components/dashboard/ContentCards";
import { PrivilegeCards } from "@/components/dashboard/PrivilegeCards";
import { EventCards } from "@/components/dashboard/EventCards";

export default function Home() {
  return (
    <MobileLayout className="!pb-0 !pt-20">

      <StatusCard />

      <ContentCards />

      <PrivilegeCards />

      <EventCards />

      <div className="pb-8" />

    </MobileLayout>
  );
}
