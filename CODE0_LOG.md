### Debugging: "Route not found" on /api/auth/register
- I asked: why POST /api/auth/register returns "Route not found" (told it not to edit files)
- Code0 said: the 404 handler in app.js was registered before the auth routes, so requests never reached them
- I verified by: opening app.js and confirming the order, moving the 404 and error handlers below all route mounts, restarting, and retesting
- Outcome: register returns 201 and login returns 200

### Debugging: 404 on /check
- I asked: why POST /check returns "Route not found" with a valid token
- Code0 said: my URL had a double slash (/api//puzzles/...), which matches no route
- I verified by: correcting the URL and resending
- Outcome: the check route responded normally


### Debugging review: malformed and unusual request bodies
- I asked: what status a malformed JSON body returns and which other express.json() errors should be 4xx (explain only)
- Code0 said: 400 for bad JSON, 413 for too large, 400 or 415 for a missing Content-Type
- I verified by: reading app.js (the handler Code0 quoted did not match mine), then testing three cases myself
- Found: bad JSON gave 400 after my fix; oversized body gave 500 (fixed to 413); no JSON content type gave 500 (fixed with `req.body || {}`)
- Outcome: Code0's explanation was partly wrong, but it pointed me to cases I then tested and fixed