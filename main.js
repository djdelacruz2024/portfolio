// Builds the project cards from PROJECTS (see projects.js).

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function linkButton(href, label, primary) {
  const a = el("a", primary ? "btn small primary" : "btn small", label);
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener";
  return a;
}

function featuredCard(p) {
  const card = el("article", "card");

  const head = el("div", "card-head");
  head.append(el("h3", "", p.title));
  if (p.status) head.append(el("span", "badge", p.status));
  card.append(head);

  card.append(el("p", "", p.summary));
  if (p.decision) card.append(el("p", "decision", p.decision));

  const tags = el("ul", "tags");
  p.tags.forEach((t) => tags.append(el("li", "", t)));
  card.append(tags);

  const actions = el("div", "actions");
  if (p.demo) actions.append(linkButton(p.demo, "Live demo ↗", true));
  if (p.github) actions.append(linkButton(p.github, "GitHub ↗", !p.demo));
  if (!p.demo && !p.github) actions.append(el("span", "soon", "Repo coming soon"));
  card.append(actions);

  return card;
}

function moreItem(p) {
  const li = el("li");
  const a = el("a", "", p.title);
  a.href = p.github || p.demo;
  a.target = "_blank";
  a.rel = "noopener";
  li.append(a, el("span", "", " · " + p.summary));
  return li;
}

const featured = document.getElementById("featured");
const more = document.getElementById("more");
PROJECTS.forEach((p) => {
  if (p.featured) featured.append(featuredCard(p));
  else if (p.github || p.demo) more.append(moreItem(p));
});
if (!more.children.length) more.previousElementSibling.remove();

document.getElementById("year").textContent = new Date().getFullYear();
