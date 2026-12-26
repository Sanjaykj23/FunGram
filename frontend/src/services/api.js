const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function registerEmail(email) {
  const response = await fetch(`${API_URL}/api/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email
    })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Registration failed");
  }

  return data;
}

export async function saveUser(email, pass) {
  const response = await fetch(`${API_URL}/api/login`,{
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email,
        pass
      })
    }
  );

  if (!response.ok) {
    throw new Error("Failed to save user");
  }

  return response.json();
}