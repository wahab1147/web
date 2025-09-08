import sql from '../../utils/sql.js';

export async function POST(request) {
  try {
    const body = await request.json();
    
    // Verify PayPal webhook (in production, you should verify the webhook signature)
    console.log('PayPal webhook received:', body);

    // Handle different event types
    if (body.event_type === 'CHECKOUT.ORDER.APPROVED') {
      await handleOrderApproved(body);
    } else if (body.event_type === 'PAYMENT.CAPTURE.COMPLETED') {
      await handlePaymentCompleted(body);
    }

    return Response.json({ received: true });

  } catch (error) {
    console.error('PayPal webhook error:', error);
    return Response.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    );
  }
}

async function handleOrderApproved(webhookData) {
  try {
    const paypalOrderId = webhookData.resource.id;
    
    // Update order status to approved
    await sql`
      UPDATE orders 
      SET status = 'paid', updated_at = CURRENT_TIMESTAMP
      WHERE paypal_order_id = ${paypalOrderId}
    `;

    console.log(`Order approved: ${paypalOrderId}`);
  } catch (error) {
    console.error('Error handling order approval:', error);
  }
}

async function handlePaymentCompleted(webhookData) {
  try {
    const paymentId = webhookData.resource.id;
    const paypalOrderId = webhookData.resource.supplementary_data?.related_ids?.order_id;
    
    if (!paypalOrderId) {
      console.error('No PayPal order ID found in payment webhook');
      return;
    }

    // Get order details from database
    const orderResult = await sql`
      SELECT * FROM orders 
      WHERE paypal_order_id = ${paypalOrderId}
      LIMIT 1
    `;

    if (orderResult.length === 0) {
      console.error('Order not found for PayPal order ID:', paypalOrderId);
      return;
    }

    const order = orderResult[0];

    // Update order with payment ID and status
    await sql`
      UPDATE orders 
      SET payment_id = ${paymentId}, status = 'paid', updated_at = CURRENT_TIMESTAMP
      WHERE id = ${order.id}
    `;

    // Generate and send VIN report via email
    await generateAndSendReport(order);

    console.log(`Payment completed for order ${order.id}`);

  } catch (error) {
    console.error('Error handling payment completion:', error);
  }
}

async function generateAndSendReport(order) {
  try {
    // In a real application, this would:
    // 1. Call external VIN data APIs to generate the actual report
    // 2. Format the data into a professional PDF report
    // 3. Send the report via email using a service like SendGrid, Mailgun, etc.
    
    // For this demo, we'll simulate report generation and email sending
    const reportData = await generateMockReport(order.vin, order.report_type);
    const emailSent = await sendReportEmail(order, reportData);
    
    if (emailSent) {
      // Update order status to delivered
      await sql`
        UPDATE orders 
        SET status = 'delivered', updated_at = CURRENT_TIMESTAMP
        WHERE id = ${order.id}
      `;
      console.log(`Report delivered for order ${order.id}`);
    } else {
      console.error(`Failed to send report for order ${order.id}`);
    }

  } catch (error) {
    console.error('Error generating and sending report:', error);
  }
}

async function generateMockReport(vin, reportType) {
  // Mock report generation
  // In production, this would call real VIN data APIs
  return {
    vin: vin,
    reportType: reportType,
    generatedAt: new Date().toISOString(),
    vehicleInfo: {
      make: 'Toyota',
      model: 'Camry',
      year: 2018,
      engine: '2.5L 4-Cylinder'
    },
    accidentHistory: {
      totalAccidents: 0,
      details: 'No accidents reported'
    },
    titleInfo: {
      status: 'Clean',
      ownershipChanges: 2
    },
    serviceRecords: {
      totalServices: 12,
      lastService: '2023-08-15'
    }
  };
}

async function sendReportEmail(order, reportData) {
  try {
    // Mock email sending
    // In production, you would use a real email service like:
    // - SendGrid
    // - Mailgun  
    // - Amazon SES
    // - Resend
    
    console.log(`Sending VIN report to ${order.email} for VIN ${order.vin}`);
    
    // Simulate email sending delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In production, you would:
    // 1. Generate a PDF report using libraries like jsPDF or Puppeteer
    // 2. Send the email with the PDF attachment
    // 3. Include proper email templates with branding
    // 4. Handle email delivery failures and retries
    
    const emailSubject = `Your VIN Checkar Report - ${order.vin}`;
    const emailBody = `
      Dear ${order.first_name} ${order.last_name},
      
      Thank you for your order! Your ${order.report_type} vehicle history report for VIN ${order.vin} is now ready.
      
      Report Summary:
      - Vehicle: ${reportData.vehicleInfo.year} ${reportData.vehicleInfo.make} ${reportData.vehicleInfo.model}
      - Accidents: ${reportData.accidentHistory.totalAccidents} reported
      - Title Status: ${reportData.titleInfo.status}
      - Service Records: ${reportData.serviceRecords.totalServices} entries
      
      Your complete detailed report is attached as a PDF.
      
      If you have any questions, please contact our support team at support@vincheckar.com.
      
      Best regards,
      VIN Checkar Team
    `;
    
    // Simulate successful email sending
    console.log('Email sent successfully:', emailSubject);
    return true;
    
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
}