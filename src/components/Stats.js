function Stats({ items }) {
  if (items.length === 0) {
    return (
      <footer className="stats">
        <span>🗒️ You have no notes yet. Start adding some! 🖊️</span>
      </footer>
    );
  }

  const totalItems = items.length;
  const doneItems = items.filter((item) => item.done).length;
  const percentage = Math.round((doneItems / totalItems) * 100);
  return (
    <footer className="stats">
      <span>
        {/* 🗒️ You have {totalItems} notes and {doneItems} are checked ({percentage}
        %)✅ */}

        {percentage === 100
          ? "✅  You've done everything"
          : `🗒️ you have ${totalItems} records and only ${doneItems} checked (${percentage}%)`}
      </span>
    </footer>
  );
}

export default Stats;
