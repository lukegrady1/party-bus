export async function postToWebhook(
  url: string,
  data: Record<string, unknown>
) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`Webhook POST failed: ${response.status}`);
  }

  return response;
}
