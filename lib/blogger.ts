import { google } from "googleapis";

const BLOGGER_SCOPES = ["https://www.googleapis.com/auth/blogger"];

export type PublishResult = {
  id: string;
  url?: string;
  title: string;
  published?: string;
};

function getOAuth2Client() {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const refreshToken = process.env.GOOGLE_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error("Missing Google OAuth env vars");
  }

  const oauth2Client = new google.auth.OAuth2({
    clientId,
    clientSecret,
    redirectUri: "https://agentic-a171bac0.vercel.app/api/oauth/callback" // not used with refresh token
  });
  oauth2Client.setCredentials({ refresh_token: refreshToken });
  return oauth2Client;
}

export async function publishToBlogger(params: {
  blogId: string;
  title: string;
  contentHtml: string;
  labels?: string[];
  isDraft?: boolean;
}): Promise<PublishResult> {
  const auth = getOAuth2Client();
  const blogger = google.blogger({ version: "v3", auth });

  const res = await blogger.posts.insert({
    blogId: params.blogId,
    requestBody: {
      kind: "blogger#post",
      title: params.title,
      content: params.contentHtml,
      labels: params.labels ?? [],
    },
    isDraft: params.isDraft ?? false
  });

  const data = res.data as any;
  return {
    id: data.id,
    url: data.url,
    title: data.title,
    published: data.published
  };
}
