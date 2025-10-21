export async function getRepoStats(
  repo: string
): Promise<{ stars: number; forks: number }> {
  try {
    const response = await fetch(
      repo.replace("https://github.com", "https://api.github.com/repos"),
      {
        headers: {
          Accept: "application/vnd.github.v3+json",
        },
      }
    );

    if (response.status !== 200) {
      throw new Error("Failed to fetch");
    }

    const data = await response.json();
    return {
      stars: data.stargazers_count,
      forks: data.forks_count,
    };
  } catch (error) {
    console.log(error);
    return {
      stars: 0,
      forks: 0,
    };
  }
}
