import { url, key } from '../config.js';

const QUERY = `query($u:String!){matchedUser(username:$u){userCalendar{submissionCalendar} submitStatsGlobal{acSubmissionNum{difficulty count}}} recentAcSubmissionList(username:$u,limit:20){title timestamp}}`;
const reply = (status, body) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } });

// Reads a public LeetCode profile for the signed-in owner of this site.
export async function GET(request) {
  const auth = request.headers.get('authorization') || '';
  if (!/^Bearer [\w.-]+$/.test(auth)) return reply(401, { error: 'Sign in first' });
  try {
    const me = await fetch(`${url}/auth/v1/user`, { headers: { apikey: key, authorization: auth }, signal: AbortSignal.timeout(8000) });
    if (!me.ok) return reply(401, { error: 'Sign in first' });
    const user = new URL(request.url).searchParams.get('user') || '';
    if (!/^[\w-]{1,40}$/.test(user)) return reply(400, { error: 'Bad username' });
    const res = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: { 'content-type': 'application/json', referer: 'https://leetcode.com' },
      body: JSON.stringify({ query: QUERY, variables: { u: user } }),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) return reply(502, { error: `LeetCode answered ${res.status}` });
    return reply(200, await res.json());
  } catch {
    return reply(502, { error: 'Could not reach LeetCode' });
  }
}
