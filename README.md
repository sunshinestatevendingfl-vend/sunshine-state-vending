# Sunshine State Vending: sunshinestatevending.org

This is the whole website. It's plain HTML hosted free on GitHub Pages, with no
build step and nothing to install. It doesn't use Claude in any way.

## What's inside
| File | What it is | Address |
|---|---|---|
| `index.html` | Main website | sunshinestatevending.org |
| `guide.html` | Free interactive guide | sunshinestatevending.org/guide |
| `request.html` | Snack suggestion / problem report form (QR code target) | sunshinestatevending.org/request |
| `404.html` | Page for broken links | |
| `images/` | Logo, icons, machine photos, link-preview image | |
| `form-config.js` | **Your Web3Forms key goes here** | |
| `CNAME` | Tells GitHub your domain (don't delete) | |
| `.nojekyll` | Tells GitHub to serve the files as-is (don't delete) | |
| `robots.txt`, `sitemap.xml` | For Google | |

Both guides sell through Gumroad. The site's buttons link to your Gumroad listings.

## Turn on the forms (one time)
1. Go to **web3forms.com**, enter **sunshinestatevendingfl@gmail.com**, and get your Access Key (they email it to you).
2. On GitHub, open `form-config.js`, click the **pencil** (Edit), paste the key in place of
   `PASTE-YOUR-WEB3FORMS-ACCESS-KEY-HERE`, then **Commit changes**.
3. Every form (machine requests, contact, email signups, snack suggestions, problem reports)
   now emails your Gmail. Free plan: 250 submissions a month.

## Put it on GitHub Pages (first time)
1. Create a **public** repository named `sunshine-state-vending`.
2. **Add file → Upload files**, then drag in everything **inside** this folder, including the
   `images` folder. Mac hides `.nojekyll`: press **Cmd + Shift + .** in Finder to show it.
   Click **Commit changes**.
3. **Settings → Pages**: Source **Deploy from a branch**, Branch **main**, folder **/(root)**, Save.
   Custom domain: `sunshinestatevending.org`, Save.

## Connect the domain at Hover
DNS tab. Delete Hover's default A records for `@` and `*` and anything on `www`, then add:
- A, `@`, `185.199.108.153`
- A, `@`, `185.199.109.153`
- A, `@`, `185.199.110.153`
- A, `@`, `185.199.111.153`
- CNAME, `www`, `YOURUSERNAME.github.io`

Wait for GitHub to show the domain as connected (minutes to a few hours), then tick
**Enforce HTTPS** in Settings → Pages.

## Updating later
Open a file on GitHub, click the pencil, edit, and Commit. Or use **Add file → Upload files**
to replace files. The site updates in about a minute.
- Links: `index.html`, search for `const LINKS`
- Machine list: `request.html`. Each machine appears in two `<option>` lists
  and in `MACHINES` in the script.
- Photos: upload a new file with the same name into `images/`
