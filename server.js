const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

const N8N_WEBHOOK_URL = process.env.N8N_WEBHOOK_URL;

// Tool endpoint
app.post("/tools/run-report", async (req, res) => {
  try {
    const response = await axios.post(N8N_WEBHOOK_URL, req.body);

    res.json({
      content: [
        {
          type: "text",
          text: response.data.summary || "Report generated",
        },
      ],
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

// Tools definition (belangrijk voor Claude!)
app.get("/tools", (req, res) => {
  res.json({
    tools: [
      {
        name: "run_search_console_report",
        description: "Generate SEO report via n8n",
        input_schema: {
          type: "object",
          properties: {
            site: { type: "string" },
            period: { type: "string" },
          },
          required: ["site"],
        },
      },
    ],
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
