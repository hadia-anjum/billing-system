import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const receipt = await db.receipts.findById(id);
    if (!receipt) {
      return NextResponse.json({ error: 'Receipt not found' }, { status: 404 });
    }
    return NextResponse.json(receipt);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const data = await request.json();
    const { user, ...updates } = data;

    const updated = await db.receipts.findByIdAndUpdate(id, updates);
    if (!updated) {
      return NextResponse.json({ error: 'Receipt not found' }, { status: 404 });
    }

    await db.auditLogs.create({
      user: user || 'Anonymous',
      action: `Updated receipt: ${id}`
    });

    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(request.url);
    const user = searchParams.get('user') || 'Anonymous';

    const success = await db.receipts.findByIdAndDelete(id);
    if (!success) {
      return NextResponse.json({ error: 'Receipt not found' }, { status: 404 });
    }

    await db.auditLogs.create({
      user: user,
      action: `Deleted receipt: ${id}`
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
