async function generateCampaign() {
  const url =
    document.getElementById("url").value;

  const response = await fetch(
    "/generate",
    {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json"
      },
      body: JSON.stringify({ url })
    }
  );

  const data =
    await response.json();

  document.getElementById(
    "caption"
  ).innerText = data.caption;

  document.getElementById(
    "image"
  ).src =
    data.image;
}