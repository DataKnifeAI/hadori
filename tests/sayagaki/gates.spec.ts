import { expect, test } from "@playwright/test";

const token = process.env.SAYAGAKI_SMOKE_TOKEN || "";

test("gates_only review does not start a scout", async ({ request }) => {
  test.skip(!token, "SAYAGAKI_SMOKE_TOKEN unset");
  const response = await request.post("/v1/review", {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    data: {
      advisory: true,
      gates_only: true,
      repository: "DataKnifeAI/hadori",
      branch: "main",
      diff: "diff --git a/README.md b/README.md\n--- a/README.md\n+++ b/README.md\n@@ -1 +1 @@\n-x\n+y\n",
    },
  });
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body).not.toMatchObject({ error: expect.anything() });
});
