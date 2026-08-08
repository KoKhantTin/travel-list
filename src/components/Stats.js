export default function Stats({ items }) {
  if (!items.length)
    return (
      <p className="stats">
        <em>Start adding some items to your packing list 🚀</em>
      </p>
    );
  const numItems = items.length;
  const numPacket = items.filter((item) => item.packed).length;
  const percentage = Math.round((numPacket / numItems) * 100);

  return (
    <footer className="stats">
      <em>
        {percentage === 100
          ? "You got everything! Ready To go 💪"
          : `You have ${numItems} items on your list, and you already packed ${numPacket} (${percentage}%)`}
      </em>
    </footer>
  );
}
