export default function TodoHeader() {
  const date = new Date();
  const todayDate = date.toLocaleString("en-RS", {
    month: "short",
    day: "numeric",
  });

  return (
    <header className="todoHeader">
      <div className="userInfo">
        <h1>Hi Jackie</h1>
        <p>Here is your chores for today</p>
      </div>
      <div className="todoDate">
        <span>{todayDate}</span>
      </div>
    </header>
  );
}
