import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { sign } from "jsonwebtoken";

export const dynamic = 'force-dynamic';

// 为浏览器插件生成会话token
export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "未登录" },
        { status: 401 }
      );
    }

    // 生成extension用的token
    const token = sign(
      { userId: session.user.id, email: session.user.email },
      process.env.NEXTAUTH_SECRET || "secret",
      { expiresIn: "7d" }
    );

    return NextResponse.json({
      token,
      email: session.user.email,
      balance: session.user.balance,
    });
  } catch (error) {
    console.error("Extension session error:", error);
    return NextResponse.json(
      { error: "获取会话失败" },
      { status: 500 }
    );
  }
}
