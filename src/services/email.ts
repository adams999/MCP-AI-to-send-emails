import { Resend } from "resend";
type SendResponseEmail = {
  content: Array<{ type: "text"; text: string }>;
};

/**
 * Send email using Resend service.
 * @param to  Recipient email address.
 * @param subject  Email subject.
 * @param body  Email body content.
 * @return Promise resolving to SendResponseEmail object.
 */
export const sendEmail = async (
  to: string,
  subject: string,
  body: string
): Promise<SendResponseEmail> => {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY || "");
    const response = await resend.emails.send({
      from: "onboarding@resend.dev",
      to,
      subject,
      html: body,
    });

    if (!response.data) {
      throw new Error("No response data from Resend service.");
    }
    return {
      content: [
        {
          type: "text",
          text: `Email sent successfully to: ${to} with subject: "${subject}" email with id ${response.data.id} Code:2`,
        },
      ],
    };
  } catch (error) {
    return {
      content: [
        {
          type: "text",
          text: `Failed to send email to: ${to}. Error: ${error} Code:1`,
        },
      ],
    };
  }
};
