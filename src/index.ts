import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { sendEmail } from "./services/email.js";

/**
 * Define mcp server.
 * Definition of mcp server and configuration of transport with STDIO.
 */
const server = new McpServer({
  name: "mcp-send-emails",
  version: "0.0.1",
});

/**
 * Define the Tools.
 */
const TOOL_COMMAND_NAME = "send_emails";
const TOOL_COMMAND_DESCRIPTION = "Send emails to a list of recipients.";
const TOOL_COMMAND_SCHEMA = {
  to: z
    .array(z.string().email())
    .describe("List of recipient email addresses."),
  subject: z.string().describe("Subject of the email."),
  body: z.string().describe("Body content of the email."),
};

server.tool(
  TOOL_COMMAND_NAME,
  TOOL_COMMAND_DESCRIPTION,
  TOOL_COMMAND_SCHEMA,
  async ({ to, subject, body }: { to: string[], subject: string, body: string }) => {
    return await sendEmail(to.join(", "), subject, body);
  }
);

/**
 * Define main function.
 */
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

/**
 * Execute main function.
 */
main().catch((error) => {
  console.error("Error occurred while starting the server:", error);
  process.exit(1);
});
