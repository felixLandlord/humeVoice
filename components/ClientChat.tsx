"use client";

import Chat from "@/components/Chat";

export default function ClientChat({
  accessToken,
}: {
  accessToken: string;
}) {
  return <Chat accessToken={accessToken} />;
}
