import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const receipts = await db.receipts.find();
    return NextResponse.json(receipts);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const receiptData = await request.json();
    const { user, ...receiptDetails } = receiptData;

    if (!receiptDetails.amount || !receiptDetails.name) {
      return NextResponse.json({ error: 'Name and amount are required' }, { status: 400 });
    }

    const newReceipt = await db.receipts.create(receiptDetails);

    // Log action
    await db.auditLogs.create({
      user: user || 'Anonymous',
      action: `Generated receipt: ${newReceipt.id} (Amount: ${newReceipt.amount})`
    });

    return NextResponse.json(newReceipt);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
