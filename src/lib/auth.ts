export async function getAccessToken() {
  const url = `https://login.microsoftonline.com/${process.env.MICROSOFT_TENANT_ID}/oauth2/v2.0/token`;

  const body = new URLSearchParams({
    grant_type: "refresh_token",
    client_id: process.env.MICROSOFT_CLIENT_ID || "",
    client_secret: process.env.MICROSOFT_CLIENT_SECRET || "",
    refresh_token: process.env.MICROSOFT_REFRESH_TOKEN || "",
  });

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: body.toString(),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Error fetching access token:", errorData);
      throw new Error(`Failed to fetch access token: ${response.statusText}`);
    }

    const data = await response.json();
    console.log("Access Token Retrieved:", data.access_token);
    return data;
  } catch (error) {
    throw error;
  }
}
