# Four Things

A daily tracker for learning AI engineering: one coding problem, one paper, one code exercise and a book. It has a focus timer, streaks, points, rewards, charts, an Excel export, and LeetCode and NeetCode sync.

Plain HTML, CSS and JavaScript with no build step. Hosted on Vercel. Login and storage run on [Supabase](https://supabase.com), which is open source.

## Set up

1. Create a free project at supabase.com.
2. In **SQL Editor**, paste all of `supabase.sql` and run it.
3. In **Authentication > Users**, choose **Add user > Create new user**. Enter your email and a strong password, and turn on **Auto Confirm User**.
4. In the **Authentication** sign-in settings, turn off **Allow new users to sign up**. You are now the only account.
5. Copy the project URL and the **publishable** key into `config.js`. Never use the secret key there.
6. Deploy. On Vercel, use the framework preset **Other** with no build command.

## Files

| File | What it does |
|---|---|
| `index.html`, `styles.css`, `app.js` | The app |
| `config.js` | Which Supabase project to use |
| `supabase.sql` | The table, and the rule that locks each row to its owner |
| `api/leetcode.js` | Reads your public LeetCode profile, for signed-in users only |
| `api/ping.js` | Runs daily so the free Supabase project doesn't pause |
| `vercel.json` | Security headers and the daily schedule |
| `vendor/supabase.js` | Supabase client 2.120.0 (MIT) |

## Good to know

- LeetCode has no official API. If sync stops working, LeetCode probably changed something.
- NeetCode sync needs a public GitHub repo.
- Book details come from Open Library.
