function getOrderNumber(order) {
  return order._id.toString().slice(-6).toUpperCase();
}

function formatOrderMessage(order) {
  const itemLines = order.items
    .map(
      (item) =>
        `- ${item.name} (size ${item.size}) x${item.quantity} = KSh ${(
          item.price * item.quantity
        ).toLocaleString()}`
    )
    .join('\n');

  return [
    `New order ${getOrderNumber(order)}`,
    '',
    `Customer: ${order.customerName}`,
    `Phone: ${order.phone}`,
    `Address: ${order.address}`,
    '',
    'Items:',
    itemLines,
    '',
    `Total: KSh ${order.total.toLocaleString()} (cash on delivery)`,
  ].join('\n');
}

async function sendEmail(subject, text) {
  const apiKey = process.env.BREVO_API_KEY;
  const from = process.env.ALERT_FROM_EMAIL;
  const to = (process.env.ALERT_TO_EMAIL || '')
    .split(',')
    .map((email) => email.trim())
    .filter(Boolean);

  if (!apiKey || !from || to.length === 0) {
    console.log('Email alerts are not set up. Skipping.');
    return;
  }

  try {
    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        'api-key': apiKey,
      },
      body: JSON.stringify({
        sender: { name: 'Bena Online Shoes', email: from },
        to: to.map((email) => ({ email })),
        subject,
        textContent: text,
      }),
    });

    if (!res.ok) {
      const details = await res.text();
      console.error('Email alert failed:', res.status, details);
    }
  } catch (err) {
    console.error('Email alert error:', err.message);
  }
}

async function sendOrderAlert(order) {
  const subject = `New order ${getOrderNumber(order)} - KSh ${order.total.toLocaleString()}`;
  await sendEmail(subject, formatOrderMessage(order));
}

module.exports = { sendOrderAlert };