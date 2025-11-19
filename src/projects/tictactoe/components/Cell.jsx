function Cell({ value, position, onClick, isWining }) {
  return (
    <button onClick={onClick} className={`cell`}>
      {value}
    </button>
  );
}

export default Cell;
