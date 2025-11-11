import { TodoFilterProps } from "../TodoTypes";

export default function TodoFilterTabs({
  activeTab,
  setActiveTab,
}: TodoFilterProps) {
  return (
    <section className="filterSection">
      <>
        <button
          className={activeTab === "Day" ? "active" : ""}
          onClick={() => setActiveTab("Day")}
        >
          Day
        </button>
        <button
          className={activeTab === "Week" ? "active" : ""}
          onClick={() => setActiveTab("Week")}
        >
          Week
        </button>
        <button
          className={activeTab === "Month" ? "active" : ""}
          onClick={() => setActiveTab("Month")}
        >
          Month
        </button>
      </>
    </section>
  );
}
