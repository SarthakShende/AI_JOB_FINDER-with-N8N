export async function findJobs(
  token: string,
  skills: string[],
  experience: number
) {
  const res = await fetch("http://localhost:8000/api/find-jobs", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ skills, experience }),
  });

  if (!res.ok) {
    throw new Error("Backend error");
  }

  return res.json();
}