import { MobileLayout } from "@/components/layout/MobileLayout";
import { StatusCard } from "@/components/dashboard/StatusCard";
import { ContentCards } from "@/components/dashboard/ContentCards";
import { PrivilegeCards } from "@/components/dashboard/PrivilegeCards";

export default function Home() {
  return (
    <MobileLayout className="!pb-0 !pt-20">

      <StatusCard />

      <ContentCards />

      <PrivilegeCards />

      <div className="pb-8" />

    </MobileLayout>
  );
}
