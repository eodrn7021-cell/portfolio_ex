function Figure({ data }) {
  const { url, desc } = data;

  return (
    <figure>
      <img alt={data.title} src={data.url} />
      <figcaption>{data.desc}</figcaption>
    </figure>
  );
}

export default Figure;
