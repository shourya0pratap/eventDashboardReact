import InputForm from "./InputForm";
import EventGrid from "./EventGrid";

const LayoutWrapper = () => {
  return (
    <div className="relative min-h-screen bg-[#050505] overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[40px_40px] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      <div className="relative z-10 p-8 max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
        <aside className="lg:w-96 shrink-0">
          <div className="sticky top-8">
            <InputForm />
          </div>
        </aside>
        <main className="flex-1">
          <EventGrid />
        </main>
      </div>
    </div>
  );
};

export default LayoutWrapper;
