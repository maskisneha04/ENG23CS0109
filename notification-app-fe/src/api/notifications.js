export async function fetchNotifications() {
  const url = "http://4.224.186.213/evaluation-service/notifications";

  try {
    const response = await fetch(url, {
      headers: {
        clientID: "8345479f-eda8-4b36-b4cd-f44ab42460c4",
        clientSecret: "uKhsguavcirJtyqw",
      },
    });

    if (!response.ok) {
      throw new Error(`Request failed with ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);

    return {
      notifications: [],
      error: error.message,
    };
  }
}