/* ===================== Products ===================== */
const IMG = 'images/';

const products = [
  { id: 1,  name: 'Money Oversized',     price: 450, cat: 'Streetwear',       images: ['01-money-oversized-back.jpg', '01-money-oversized-front.jpg'] },
  { id: 2,  name: 'Vandalism',           price: 499, cat: 'Streetwear',       images: ['02-vandalism.jpg'] },
  { id: 3,  name: 'Reborn',              price: 499, cat: 'Streetwear',       images: ['03-reborn.jpg'] },
  { id: 4,  name: 'Absolute Speed Car',  price: 450, cat: 'Motorsport',       images: ['04-absolute-speed-car.jpg'] },
  { id: 5,  name: 'Extreme Speed Bike',  price: 550, cat: 'Motorsport',       images: ['05-extreme-speed-bike.jpg'] },
  { id: 6,  name: 'Cinema Portrait',     price: 399, cat: 'Cinema',           images: ['06-cinema-portrait.jpg'] },
  { id: 7,  name: 'Customized Eyes',     price: 550, cat: 'Custom',           images: ['07-customized-eyes.jpg'] },
  { id: 8,  name: 'Eyes Never Lie',      price: 450, cat: 'Custom',           images: ['08-eyes-never-lie.jpg'] },
  { id: 9,  name: 'The Hunter',          price: 499, cat: 'Streetwear',       images: ['09-the-hunter.jpg'] },
  { id: 10, name: 'Positive Rider',      price: 449, cat: 'Motorsport',       images: ['10-positive-rider.jpg'] },
  { id: 11, name: 'Double Agent',        price: 399, cat: 'Cinema',           images: ['11-double-agent.jpg'] },
  { id: 12, name: 'GOAT Cricket',        price: 499, cat: 'Cricket',          images: ['12-goat-cricket.jpg'] },
  { id: 13, name: 'Cricket Champion',    price: 499, cat: 'Cricket',          images: ['13-cricket-champion.jpg'] },
  { id: 14, name: 'Master',              price: 399, cat: 'Cinema',           images: ['14-master.jpg'] },
  { id: 15, name: 'GTA Gaming',          price: 499, cat: 'Gaming & Cartoon', images: ['15-gta-gaming.jpg'] },
  { id: 16, name: 'Cartoon Oversized',   price: 450, cat: 'Gaming & Cartoon', images: ['16-cartoon-oversized.jpg'] },
  { id: 17, name: 'Dark Edition',        price: 399, cat: 'Streetwear',       images: ['17-dark-edition.jpg'] },
  { id: 18, name: 'Women’s Bored',       price: 450, cat: 'Women',            images: ['18-womens-bored.jpg'] },
  { id: 19, name: 'Casual 87',           price: 350, cat: 'Streetwear',       images: ['19-casual-87.jpg'] },
  { id: 20, name: 'Sincere Oversized',   price: 499, cat: 'Streetwear',       images: ['20-sincere-oversized.jpg'] },
  { id: 21, name: 'Thalapathy',          price: 399, cat: 'Cinema',           images: ['21-thalapathy.jpg'] },
  { id: 22, name: 'Custom Sleeve Print', price: 450, cat: 'Custom',           images: ['22-custom-sleeve-print.jpg'] }
];

// Add the "images/" folder path to every product image
products.forEach(p => { p.images = p.images.map(file => IMG + file); });

/* ===================== State & helpers ===================== */
const WHATSAPP_NUMBER = '919345369440';
let category = 'All';
let cart = [];

const $ = id => document.getElementById(id);
const money = n => '₹' + n;

function wa(msg) {
  window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
}

function get(id) {
  return products.find(p => p.id === id);
}

function size(id) {
  return $('size' + id).value || 'Please confirm size';
}

/* ===================== Product grid ===================== */
function setCategory(c) {
  category = c;
  $('search').value = '';
  render();
}

function render() {
  const cats = ['All', ...new Set(products.map(p => p.cat)), 'New arrivals'];
  $('filters').innerHTML = cats
    .map(c => `<button class="${c === category ? 'active' : ''}" onclick="setCategory('${c}')">${c}</button>`)
    .join('');

  const q = $('search').value.toLowerCase();
  const list = products.filter(p =>
    (category === 'All' || p.cat === category || (category === 'New arrivals' && p.id >= 20)) &&
    (p.name + ' ' + p.cat).toLowerCase().includes(q)
  );

  $('result').textContent = list.length + ' styles';

  $('grid').innerHTML = list.map(p => `
    <article class="product">
      <div class="photo" tabindex="0" role="button" aria-label="View ${p.name}"
           onclick="view(${p.id})" onkeydown="if(event.key==='Enter')view(${p.id})">
        <img loading="lazy" src="${p.images[0]}" alt="${p.name}">
        <span class="tag">${p.cat}</span>
      </div>
      <h3>${p.name}</h3>
      <div class="muted">ARAKES / ${String(p.id).padStart(3, '0')}</div>
      <div class="price">${money(p.price)}</div>
      <div class="actions">
        <select id="size${p.id}" aria-label="Preferred size">
          <option value="">Size</option>
          ${['S', 'M', 'L', 'XL', 'XXL'].map(s => `<option>${s}</option>`).join('')}
        </select>
        <button onclick="add(${p.id})">ADD TO BAG</button>
      </div>
      <a class="order" href="#" onclick="event.preventDefault(); order(${p.id})">Order on WhatsApp ↗</a>
    </article>`).join('') || '<p>No matching styles.</p>';
}

/* ===================== Zoom view ===================== */
function view(id) {
  const p = get(id);
  $('zoomtitle').textContent = p.name;
  $('zoomimg').src = p.images[0];
  $('views').innerHTML = p.images.length > 1
    ? '<button onclick="switchView(0)">Back</button> <button onclick="switchView(1)">Front</button>'
    : '';
  window.current = p;
  $('zoom').showModal();
}

function switchView(i) {
  $('zoomimg').src = window.current.images[i];
}

/* ===================== Orders & bag ===================== */
function order(id) {
  const p = get(id);
  wa(`Hi ARAKES! I want to order ${p.name} (ARAKES ${id}), ${money(p.price)}, size: ${size(id)}. Please confirm availability and delivery.`);
}

function add(id) {
  const s = size(id);
  const line = cart.find(x => x.id === id && x.size === s);
  if (line) line.qty++;
  else cart.push({ id, size: s, qty: 1 });
  update();
  showCart();
}

function update() {
  $('count').textContent = cart.reduce((a, x) => a + x.qty, 0);

  $('items').innerHTML = cart.map((x, i) => {
    const p = get(x.id);
    return `
      <div class="cartrow">
        <img src="${p.images[0]}" alt="">
        <div>${p.name}<br>${x.size} · Qty ${x.qty}<br>${money(p.price * x.qty)}</div>
        <button onclick="remove(${i})">Remove</button>
      </div>`;
  }).join('') || '<p>Your bag is empty.</p>';

  $('total').textContent = 'Subtotal: ' + money(cart.reduce((a, x) => a + get(x.id).price * x.qty, 0));
  $('checkout').disabled = !cart.length;
}

function remove(i) {
  cart.splice(i, 1);
  update();
}

function showCart() {
  update();
  if (!$('bag').open) $('bag').showModal();
}

function checkout() {
  const lines = cart
    .map(x => `${get(x.id).name} | ${x.size} | Qty ${x.qty} | ${money(get(x.id).price * x.qty)}`)
    .join('\n');
  wa('Hi ARAKES! My order:\n' + lines + '\n' + $('total').textContent + '\nPlease confirm availability and delivery.');
}

/* ===================== Init ===================== */
$('search').addEventListener('input', render);
render();
update();
