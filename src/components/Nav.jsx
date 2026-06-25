function Nav({ data }) {
  return (
    <nav>
      <ul>
        {data.map(work => (
          <li key={work.id}>
            <a href="">{work.title}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Nav;
