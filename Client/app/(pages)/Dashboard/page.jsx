import Dashboard from "@/components/Dashboard";
import SideBar from "@/components/SideBar";

function page() {
  return (
    <section className="flex">
      <SideBar />
      <Dashboard />
    </section>
  );
}

export default page;
