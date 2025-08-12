const BUSINESS_NAME = 'Clarity Studio Photography';
const BUSINESS_TAGLINE = 'Calculate your perfect photography package with our interactive pricing tool';
const CURRENCY_SYMBOL = '$';

document.getElementById('businessName').textContent = BUSINESS_NAME;
document.getElementById('businessTag').textContent = BUSINESS_TAGLINE;
document.getElementById('currencySymbol').textContent = CURRENCY_SYMBOL;
document.getElementById('currencySymbol2').textContent = CURRENCY_SYMBOL;

function updateCalculation() {
  const sessionHours = parseInt(document.getElementById('sessionHours').value, 10);
  const sessionRate = parseInt(document.getElementById('sessionRate').value, 10);
  const editingImages = parseInt(document.getElementById('editingImages').value, 10);
  const albumCount = parseInt(document.getElementById('albumCount').value, 10);
  const albumType = parseInt(document.getElementById('albumType').value, 10);

  document.getElementById('sessionHoursDisplay').textContent = sessionHours + (sessionHours === 1 ? ' hour' : ' hours');
  document.getElementById('sessionRateDisplay').textContent = sessionRate;
  document.getElementById('editingImagesDisplay').textContent = editingImages + (editingImages === 1 ? ' image' : ' images');
  document.getElementById('albumCountDisplay').textContent = albumCount + (albumCount === 1 ? ' album' : ' albums');

  const sessionTotal = sessionHours * sessionRate;
  const editingTotal = editingImages * 50;
  const albumTotal = albumCount * albumType;
  const grandTotal = sessionTotal + editingTotal + albumTotal;

  document.getElementById('sessionTotal').textContent = CURRENCY_SYMBOL + sessionTotal.toLocaleString();
  document.getElementById('editingTotal').textContent = CURRENCY_SYMBOL + editingTotal.toLocaleString();
  document.getElementById('albumTotal').textContent = CURRENCY_SYMBOL + albumTotal.toLocaleString();
  document.getElementById('grandTotal').textContent = CURRENCY_SYMBOL + grandTotal.toLocaleString();

  document.getElementById('quoteDisplay').classList.add('hidden');
}

function generateQuote() {
  const sessionHours = parseInt(document.getElementById('sessionHours').value, 10);
  const sessionRate = parseInt(document.getElementById('sessionRate').value, 10);
  const editingImages = parseInt(document.getElementById('editingImages').value, 10);
  const albumCount = parseInt(document.getElementById('albumCount').value, 10);
  const albumType = parseInt(document.getElementById('albumType').value, 10);

  const sessionTotal = sessionHours * sessionRate;
  const editingTotal = editingImages * 50;
  const albumTotal = albumCount * albumType;
  const grandTotal = sessionTotal + editingTotal + albumTotal;

  let albumTypeName = 'Standard';
  if (albumType === 200) albumTypeName = 'Premium';
  if (albumType === 300) albumTypeName = 'Luxury';

  let quoteContent = `
    <div class="space-y-2">
      <p><strong>Photography Session:</strong> ${sessionHours} ${sessionHours === 1 ? 'hour' : 'hours'} at ${CURRENCY_SYMBOL}${sessionRate}/hr = ${CURRENCY_SYMBOL}${sessionTotal.toLocaleString()}</p>
  `;

