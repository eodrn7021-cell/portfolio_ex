function Nav({ data, currentId, onChangeMode }) {
  return (
    <nav>
      <ul>
        {data.map(work => (
          <li key={work.id}>
            <button
              type="button"
              className={currentId === work.id ? "active" : ""}
              onClick={() => {
                onChangeMode(work.id);
              }}
            >
              {work.title}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Nav;
