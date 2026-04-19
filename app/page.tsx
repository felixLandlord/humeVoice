import { getHumeAccessToken } from "@/utils/getHumeAccessToken";
import ClientChat from "@/components/ClientChat";

export default async function Page() {
  const accessToken = await getHumeAccessToken();

  if (!accessToken) {
    throw new Error('Unable to get access token');
  }

  return (
    <div className={"grow flex flex-col"}>
      <ClientChat accessToken={accessToken} />
    </div>
  );
}
