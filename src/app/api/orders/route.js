import sql from '../utils/sql.js';

export async function POST(request) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, phone, vin, reportType } = body;

    // Validate required fields
    if (!firstName || !lastName || !email || !vin || !reportType) {
      return Response.json(
        { error: 'First name, last name, email, VIN, and report type are required' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Validate VIN format (17 characters, alphanumeric)
    if (!/^[A-HJ-NPR-Z0-9]{17}$/i.test(vin)) {
      return Response.json(
        { error: 'Invalid VIN format. Must be 17 characters, alphanumeric (excluding I, O, Q)' },
        { status: 400 }
      );
    }

    // Define pricing
    const pricing = {
      basic: 34.99,
      standard: 59.99,
      advanced: 79.99,
      premium: 99.99
    };

    const price = pricing[reportType];
    if (!price) {
      return Response.json(
        { error: 'Invalid report type' },
        { status: 400 }
      );
    }

    // Create order in database
    const orderResult = await sql`
      INSERT INTO orders (first_name, last_name, email, phone, vin, report_type, price, status)
      VALUES (${firstName}, ${lastName}, ${email}, ${phone || null}, ${vin.toUpperCase()}, ${reportType}, ${price}, 'pending')
      RETURNING id
    `;

    const orderId = orderResult[0].id;

    // Create PayPal order
    const paypalOrderId = await createPayPalOrder(orderId, price, reportType);
    
    if (!paypalOrderId) {
      return Response.json(
        { error: 'Failed to create PayPal order' },
        { status: 500 }
      );
    }

    // Update order with PayPal order ID
    await sql`
      UPDATE orders 
      SET paypal_order_id = ${paypalOrderId}, updated_at = CURRENT_TIMESTAMP
      WHERE id = ${orderId}
    `;

    // Return PayPal payment URL
    const paymentUrl = `https://www.sandbox.paypal.com/checkoutnow?token=${paypalOrderId}`;

    return Response.json({
      success: true,
      orderId: orderId,
      paymentUrl: paymentUrl
    });

  } catch (error) {
    console.error('Order creation error:', error);
    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

async function createPayPalOrder(orderId, amount, reportType) {
  try {
    // PayPal API credentials (in production, use live URLs and real credentials)
    const clientId = process.env.PAYPAL_CLIENT_ID || 'demo_client_id';
    const clientSecret = process.env.PAYPAL_CLIENT_SECRET || 'demo_client_secret';
    const baseUrl = 'https://api.sandbox.paypal.com'; // Use https://api.paypal.com for production

    // Get access token
    const auth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
    
    const tokenResponse = await fetch(`${baseUrl}/v1/oauth2/token`, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: 'grant_type=client_credentials'
    });

    if (!tokenResponse.ok) {
      console.error('PayPal token error:', await tokenResponse.text());
      return null;
    }

    const tokenData = await tokenResponse.json();
    const accessToken = tokenData.access_token;

    // Create order
    const orderData = {
      intent: 'CAPTURE',
      purchase_units: [{
        reference_id: orderId.toString(),
        amount: {
          currency_code: 'USD',
          value: amount.toFixed(2)
        },
        description: `VIN Checkar ${reportType.charAt(0).toUpperCase() + reportType.slice(1)} Report`
      }],
      application_context: {
        return_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/payment/success`,
        cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/payment/cancel`
      }
    };

    const orderResponse = await fetch(`${baseUrl}/v2/checkout/orders`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(orderData)
    });

    if (!orderResponse.ok) {
      console.error('PayPal order error:', await orderResponse.text());
      return null;
    }

    const order = await orderResponse.json();
    return order.id;

  } catch (error) {
    console.error('PayPal integration error:', error);
    return null;
  }
}