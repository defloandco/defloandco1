# Sarah Handoff

---

## Pre-Session Prep

1. [ ] Create a GitHub account under Sarah's email, or have credentials ready to create one live
2. [ ] Transfer the `defloandco` repo to Sarah's GitHub account (Settings → Transfer ownership)
3. [ ] Create a Vercel account under Sarah's email (or have credentials ready)
4. [ ] Transfer the Vercel project to Sarah's account
5. [ ] Invite Sarah to Sanity project (manage.sanity.io → Members → Editor role → her email)
6. [ ] Verify CORS origins are set for production domain (with Allow credentials)
7. [ ] Verify the studio loads on production (`defloandco.com/studio`)
8. [ ] Get DNS credentials (wherever defloandco.com is registered)
9. [ ] Have the live site open on my laptop for before/after demos

---

## The Handoff

### 1. GitHub Account (~5 min)
    Create a github account.

### 2. Hosting - Vercel (~5 min)
    Log into Vercel under Sarah's account.

### 3. Domain / DNS (~10 min)
    I need domain registrar credentials.

1. Log into wherever `defloandco.com` is registered.
2. Add a domain into Vercel.
3. Create the CNAME at the domain registrar.

### 4. Content Dashboard - Sanity Studio (~15 min)

#### 4a. Create Sanity Account (~2 min)
    Invite via Sanity and add to the project.

#### 4b. Open the Studio (~1 min)
    `defloandco.com/studio` -> login with the account from 4a.

#### 4c. Tour the Interface (~5 min)
    Walk through one existing project (e.g., Chateau Marmont).  Then walk through one blog post.

#### 4d. Make a Live Edit Together (~5 min)
    Edit->save->refresh demo.

#### 4e. Adding a New Blog Post (~5 min)
    Create a new blog post - the title becomes the slug.

#### 4f. Adding a New Project (~3 min)
    Same idea as blog post.  Display order is drag/droppable.

#### 4g. Images (~2 min)
    Efficiency concerns are handled by Sanity, just upload whatever.  Alt text should ALWAYS be filled out for SEO though.

### 5. Contact Form (~5 min)

1. Create a Formspree account under Sarah's email (formspree.io)
2. Create a new form in Formspree - grab the form ID (the `xyzabcde` part from `f/xyzabcde`)
3. Add `NEXT_PUBLIC_FORMSPREE_ID` with that ID to Vercel env vars (Settings → Environment Variables)
4. Redeploy in Vercel so the env var takes effect

### 6. Old Hosting (~2 min)
    Once the new site is live and confirmed, old hosting can be canceled.

### 7. Post-Cutover

#### 7a. Adobe Typekit
    Verify `defloandco.com` is whitelisted in Sarah's Adobe Fonts kit (`eej3ikh`).  If it's not, fonts won't load.

#### 7b. Google Search Console
    Verify domain, submit sitemap.  
    
    This is what makes us googlable.

#### 7c. Google Analytics (GA4)
    Set up under Sarah's Google account.

    This is what tells us how many people are clicking/reading on what.
