import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request) {
  try {
    const { username, password, fullName, role } = await request.json();

    if (!username || !password || !fullName) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    const existingUser = await db.users.findOne({ username });
    if (existingUser) {
      return NextResponse.json({ error: 'Username already exists' }, { status: 409 });
    }

    const newUser = await db.users.create({
      username,
      password, // In real world should be hashed (e.g. bcrypt) but keep simple for full demo reliability
      fullName,
      role: role || 'employee'
    });

    await db.auditLogs.create({
      user: username,
      action: `Registered account: ${fullName} (${role || 'employee'})`
    });

    return NextResponse.json({
      success: true,
      user: {
        id: newUser.id,
        username: newUser.username,
        fullName: newUser.fullName,
        role: newUser.role
      }
    });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
