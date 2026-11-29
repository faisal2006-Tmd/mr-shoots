const links = [["About", "about"], ["Scenes", "scenes"], ["Services", "services"], ["Portfolio", "portfolio"], ["Book", "booking"], ["Instagram", "instagram"]];
export default function Nav() {
  return (
    <nav aria-label="Main">
      <a className="brand" href="#hero">MR<i>.</i>SHOOTS</a>
      <ul>{links.map(([l, id]) => <li key={id}><a href={"#" + id}>{l}</a></li>)}</ul>
      <a className="btn" href="#booking">Book your shoot</a>
    </nav>
  );
}
